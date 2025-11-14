import { Injectable } from '@angular/core';
import { Client, Message } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { BehaviorSubject, Observable } from 'rxjs';
import {HttpClient} from '@angular/common/http';

export interface ChatMessage {
  sessionId?: string;
  content: string;
  sender: string;
  timestamp: string;
}

export interface ChatSession {
  sessionId: string;
  clientName: string;
  createdAt: string;
  lastMessageAt: string;
  messages: ChatMessage[];
  hasUnreadMessages: boolean;
}

export interface SessionDTO {
  sessionId: string;
  clientName: string;
  lastMessageAt: string;
  hasUnreadMessages: boolean;
  lastMessagePreview: string;
}

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private stompClient: Client | null = null;
  private readonly connected = new BehaviorSubject<boolean>(false);
  private readonly apiUrl = 'http://localhost:8080/api';

  constructor(private readonly http: HttpClient) {
    this.connect();
  }

  private connect(): void {
    const socket = new SockJS('http://localhost:8080/ws-chat');

    this.stompClient = new Client({
      webSocketFactory: () => socket as any,
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
    });

    this.stompClient.onConnect = () => {
      console.log('Connecté au WebSocket');
      this.connected.next(true);
    };

    this.stompClient.onStompError = (frame) => {
      console.error('Erreur STOMP:', frame);
      this.connected.next(false);
    };

    this.stompClient.activate();
  }

  isConnected(): Observable<boolean> {
    return this.connected.asObservable();
  }

  // API REST
  createSession(clientName: string): Observable<ChatSession> {
    return this.http.post<ChatSession>(`${this.apiUrl}/sessions`, { clientName });
  }

  getAllSessions(): Observable<SessionDTO[]> {
    return this.http.get<SessionDTO[]>(`${this.apiUrl}/sessions`);
  }

  getMessages(sessionId: string): Observable<ChatMessage[]> {
    return this.http.get<ChatMessage[]>(`${this.apiUrl}/sessions/${sessionId}/messages`);
  }

  markAsRead(sessionId: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/sessions/${sessionId}/read`, {});
  }

  // WebSocket
  subscribe(destination: string, callback: (message: any) => void): void {
    if (this.stompClient && this.connected.value) {
      this.stompClient.subscribe(destination, (message: Message) => {
        const data = JSON.parse(message.body);
        callback(data);
      });
    } else {
      setTimeout(() => this.subscribe(destination, callback), 100);
    }
  }

  sendMessage(destination: string, message: ChatMessage): void {
    if (this.stompClient && this.connected.value) {
      this.stompClient.publish({
        destination: destination,
        body: JSON.stringify(message)
      });
    }
  }

  disconnect(): void {
    if (this.stompClient) {
      this.stompClient.deactivate();
      this.connected.next(false);
    }
  }
}
