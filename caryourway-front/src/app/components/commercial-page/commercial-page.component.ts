import {Component, OnInit} from '@angular/core';
import {CommonModule, DatePipe, NgForOf, NgIf} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {ChatMessage, SessionDTO, WebsocketService} from '../../services/chat.service';

@Component({
  selector: 'app-commercial-page',
  standalone: true,
  imports: [
    DatePipe,
    FormsModule,
    NgIf,
    NgForOf,
    CommonModule,
  ],
  templateUrl: './commercial-page.component.html',
  styleUrl: './commercial-page.component.css'
})
export class CommercialPageComponent implements OnInit {
  sessions: SessionDTO[] = [];
  selectedSessionId: string | null = null;
  messages: ChatMessage[] = [];
  newMessage: string = '';
  isConnected: boolean = false;

  constructor(private readonly websocketService: WebsocketService) {}

  ngOnInit(): void {
    // Vérifier la connexion
    this.websocketService.isConnected().subscribe(status => {
      this.isConnected = status;
      if (status) {
        this.loadSessions();
      }
    });

    // S'abonner aux mises à jour de la liste des sessions
    this.websocketService.subscribe('/topic/sessions', (sessions: SessionDTO[]) => {
      this.sessions = sessions;
    });
  }

  loadSessions(): void {
    this.websocketService.getAllSessions().subscribe(
      sessions => {
        this.sessions = sessions;
      },
      error => {
        console.error('Erreur lors du chargement des sessions:', error);
      }
    );
  }

  selectSession(session: SessionDTO): void {
    this.selectedSessionId = session.sessionId;

    // Charger les messages de la session
    this.websocketService.getMessages(session.sessionId).subscribe(
      messages => {
        this.messages = messages;
      },
      error => {
        console.error('Erreur lors du chargement des messages:', error);
      }
    );

    // Marquer comme lu
    this.websocketService.markAsRead(session.sessionId).subscribe();

    // S'abonner aux nouveaux messages pour cette session
    this.websocketService.subscribe(
      `/topic/commercial/${session.sessionId}`,
      (message: ChatMessage) => {
        if (this.selectedSessionId === session.sessionId) {
          this.messages.push(message);
        }
      }
    );
  }

  sendMessage(): void {
    if (this.newMessage.trim() && this.selectedSessionId && this.isConnected) {
      const message: ChatMessage = {
        sessionId: this.selectedSessionId,
        content: this.newMessage,
        sender: 'COMMERCIAL',
        timestamp: new Date().toISOString()
      };

      // Ajouter le message localement
      this.messages.push(message);

      // Envoyer via WebSocket
      this.websocketService.sendMessage('/app/commercial.sendMessage', message);

      // Réinitialiser l'input
      this.newMessage = '';
    }
  }

  getSelectedSession(): SessionDTO | undefined {
    return this.sessions.find(s => s.sessionId === this.selectedSessionId);
  }

  getClientInitial(): string {
    const clientName = this.getSelectedSession()?.clientName;
    return clientName && clientName.length > 0
      ? clientName.charAt(0).toUpperCase()
      : '?';
  }
}
