package com.example.caryourway_back.service;


import com.example.caryourway_back.dto.SessionDTO;
import com.example.caryourway_back.model.ChatMessage;
import com.example.caryourway_back.model.ChatSession;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
public class ChatService {

    // Stockage en mémoire des sessions
    private final Map<String, ChatSession> sessions = new ConcurrentHashMap<>();

    /**
     * Crée une nouvelle session pour un client
     */
    public ChatSession createSession(String clientName) {
        ChatSession session = new ChatSession(clientName);
        sessions.put(session.getSessionId(), session);
        return session;
    }

    /**
     * Récupère une session par son ID
     */
    public Optional<ChatSession> getSession(String sessionId) {
        return Optional.ofNullable(sessions.get(sessionId));
    }

    /**
     * Ajoute un message à une session
     */
    public void addMessage(String sessionId, ChatMessage message) {
        ChatSession session = sessions.get(sessionId);
        if (session != null) {
            session.addMessage(message);
            // Marquer comme non lu si c'est un message du client
            if ("CLIENT".equals(message.getSender())) {
                session.setHasUnreadMessages(true);
            }
        }
    }

    /**
     * Marque une session comme lue (quand le commercial ouvre la conversation)
     */
    public void markAsRead(String sessionId) {
        ChatSession session = sessions.get(sessionId);
        if (session != null) {
            session.setHasUnreadMessages(false);
        }
    }

    /**
     * Récupère toutes les sessions sous forme de DTO pour la liste
     */
    public List<SessionDTO> getAllSessionsSummary() {
        return sessions.values().stream()
                .sorted((s1, s2) -> s2.getLastMessageAt().compareTo(s1.getLastMessageAt()))
                .map(session -> {
                    String preview = session.getMessages().isEmpty()
                            ? "Aucun message"
                            : session.getMessages().get(session.getMessages().size() - 1).getContent();

                    if (preview.length() > 50) {
                        preview = preview.substring(0, 50) + "...";
                    }

                    return new SessionDTO(
                            session.getSessionId(),
                            session.getClientName(),
                            session.getLastMessageAt(),
                            session.isHasUnreadMessages(),
                            preview
                    );
                })
                .collect(Collectors.toList());
    }

    /**
     * Récupère tous les messages d'une session
     */
    public List<ChatMessage> getMessages(String sessionId) {
        ChatSession session = sessions.get(sessionId);
        return session != null ? session.getMessages() : Collections.emptyList();
    }
}