import {Component, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {CommonModule, DatePipe, NgForOf, NgIf} from '@angular/common';
import {ChatMessage, WebsocketService} from '../../services/chat.service';

@Component({
  selector: 'app-client-page',
  standalone: true,
  imports: [
    FormsModule,
    DatePipe,
    NgIf,
    NgForOf,
    CommonModule,
  ],
  templateUrl: './client-page.component.html',
  styleUrl: './client-page.component.css'
})
export class ClientPageComponent implements OnInit {
  clientName: string = '';
  sessionId: string | null = null;
  messages: ChatMessage[] = [];
  newMessage: string = '';
  isConnected: boolean = false;
  isSessionCreated: boolean = false;

  constructor(private readonly websocketService: WebsocketService) {}

  ngOnInit(): void {
    this.websocketService.isConnected().subscribe(status => {
      this.isConnected = status;
    });
  }

  startChat(): void {
    if (this.clientName.trim()) {
      this.websocketService.createSession(this.clientName).subscribe(
        session => {
          this.sessionId = session.sessionId;
          this.isSessionCreated = true;

          // S'abonner aux messages pour cette session
          this.websocketService.subscribe(
            `/topic/client/${this.sessionId}`,
            (message: ChatMessage) => {
              this.messages.push(message);
            }
          );
        },
        error => {
          console.error('Erreur lors de la création de la session:', error);
        }
      );
    }
  }

  sendMessage(): void {
    if (this.newMessage.trim() && this.sessionId && this.isConnected) {
      const message: ChatMessage = {
        sessionId: this.sessionId,
        content: this.newMessage,
        sender: 'CLIENT',
        timestamp: new Date().toISOString()
      };

      // Ajouter le message localement
      this.messages.push(message);

      // Envoyer via WebSocket
      this.websocketService.sendMessage('/app/client.sendMessage', message);

      // Réinitialiser l'input
      this.newMessage = '';
    }
  }
}
