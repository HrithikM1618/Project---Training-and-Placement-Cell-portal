package com.placement.backend.dto;

import com.placement.backend.domain.Role;

import java.time.LocalDateTime;

public class ChatContactDTO {
    private Long userId;
    private String name;
    private Role role;
    private String lastMessage;
    private LocalDateTime lastMessageTimestamp;

    public ChatContactDTO() {
    }

    public ChatContactDTO(Long userId, String name, Role role, String lastMessage, LocalDateTime lastMessageTimestamp) {
        this.userId = userId;
        this.name = name;
        this.role = role;
        this.lastMessage = lastMessage;
        this.lastMessageTimestamp = lastMessageTimestamp;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public String getLastMessage() {
        return lastMessage;
    }

    public void setLastMessage(String lastMessage) {
        this.lastMessage = lastMessage;
    }

    public LocalDateTime getLastMessageTimestamp() {
        return lastMessageTimestamp;
    }

    public void setLastMessageTimestamp(LocalDateTime lastMessageTimestamp) {
        this.lastMessageTimestamp = lastMessageTimestamp;
    }
}
