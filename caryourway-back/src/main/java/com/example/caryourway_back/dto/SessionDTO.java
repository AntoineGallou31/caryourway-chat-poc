package com.example.caryourway_back.dto;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Data
public class SessionDTO {

    private String sessionId;
    private String clientName;
    private LocalDateTime lastMessageAt;
    private boolean hasUnreadMessages;
    private String lastMessagePreview;

    public SessionDTO() {}

    public SessionDTO(String sessionId, String clientName, LocalDateTime lastMessageAt,
                      boolean hasUnreadMessages, String lastMessagePreview) {
        this.sessionId = sessionId;
        this.clientName = clientName;
        this.lastMessageAt = lastMessageAt;
        this.hasUnreadMessages = hasUnreadMessages;
        this.lastMessagePreview = lastMessagePreview;
    }
}
