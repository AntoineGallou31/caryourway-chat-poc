package com.example.caryourway_back.model;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ChatMessage {

    private String sessionId;
    private String content;
    private String sender; // "CLIENT" ou "COMMERCIAL"
    private LocalDateTime timestamp;

    public ChatMessage() {
        this.timestamp = LocalDateTime.now();
    }
}
