package com.example.caryourway_back.controller;

import com.example.caryourway_back.dto.SessionDTO;
import com.example.caryourway_back.model.ChatMessage;
import com.example.caryourway_back.model.ChatSession;
import com.example.caryourway_back.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@Controller
public class ChatController {

    @Autowired
    private ChatService chatService;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    /**
     * Endpoint REST pour créer une nouvelle session
     */
    @PostMapping("/api/sessions")
    @ResponseBody
    public ChatSession createSession(@RequestBody Map<String, String> payload) {
        String clientName = payload.get("clientName");
        ChatSession session = chatService.createSession(clientName);

        // Notifier le service commercial qu'une nouvelle session est créée
        messagingTemplate.convertAndSend("/topic/sessions",
                chatService.getAllSessionsSummary());

        return session;
    }

    /**
     * Endpoint REST pour récupérer toutes les sessions
     */
    @GetMapping("/api/sessions")
    @ResponseBody
    public List<SessionDTO> getAllSessions() {
        return chatService.getAllSessionsSummary();
    }

    /**
     * Endpoint REST pour récupérer les messages d'une session
     */
    @GetMapping("/api/sessions/{sessionId}/messages")
    @ResponseBody
    public List<ChatMessage> getMessages(@PathVariable String sessionId) {
        return chatService.getMessages(sessionId);
    }

    /**
     * Endpoint REST pour marquer une session comme lue
     */
    @PostMapping("/api/sessions/{sessionId}/read")
    @ResponseBody
    public void markAsRead(@PathVariable String sessionId) {
        chatService.markAsRead(sessionId);

        // Notifier la mise à jour de la liste
        messagingTemplate.convertAndSend("/topic/sessions",
                chatService.getAllSessionsSummary());
    }

    /**
     * WebSocket: Message du client vers le commercial
     */
    @MessageMapping("/client.sendMessage")
    public void sendMessageFromClient(@Payload ChatMessage message) {
        message.setSender("CLIENT");
        chatService.addMessage(message.getSessionId(), message);

        // Envoyer le message au commercial pour cette session
        messagingTemplate.convertAndSend(
                "/topic/commercial/" + message.getSessionId(),
                message
        );

        // Mettre à jour la liste des sessions
        messagingTemplate.convertAndSend("/topic/sessions",
                chatService.getAllSessionsSummary());
    }

    /**
     * WebSocket: Message du commercial vers le client
     */
    @MessageMapping("/commercial.sendMessage")
    public void sendMessageFromCommercial(@Payload ChatMessage message) {
        message.setSender("COMMERCIAL");
        chatService.addMessage(message.getSessionId(), message);

        // Envoyer le message au client pour cette session
        messagingTemplate.convertAndSend(
                "/topic/client/" + message.getSessionId(),
                message
        );

        // Mettre à jour la liste des sessions
        messagingTemplate.convertAndSend("/topic/sessions",
                chatService.getAllSessionsSummary());
    }
}
