package com.example.caryourway_back.model;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@Data
public class ChatSession {
    private String sessionId;
    private String clientName;
    private LocalDateTime createdAt;
    private LocalDateTime lastMessageAt;
    private List<ChatMessage> messages;

    private boolean hasUnreadMessages;

    public ChatSession() {
        this.sessionId = UUID.randomUUID().toString();
        this.createdAt = LocalDateTime.now();
        this.lastMessageAt = LocalDateTime.now();
        this.messages = new ArrayList<>();
        this.hasUnreadMessages = false;
    }

    public ChatSession(String clientName) {
        this();
        this.clientName = clientName;
    }

    public void addMessage(ChatMessage message) {
        this.messages.add(message);
        this.lastMessageAt = LocalDateTime.now();
    }
}
