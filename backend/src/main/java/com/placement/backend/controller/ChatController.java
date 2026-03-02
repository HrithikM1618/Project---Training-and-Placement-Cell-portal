package com.placement.backend.controller;

import com.placement.backend.dto.ChatContactDTO;
import com.placement.backend.dto.ChatMessageDTO;
import com.placement.backend.service.ChatService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/chat")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @GetMapping("/contacts")
    public ResponseEntity<List<ChatContactDTO>> getRecentContacts(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(chatService.getRecentContacts(userDetails.getUsername()));
    }

    @GetMapping("/{userId}")
    public ResponseEntity<List<ChatMessageDTO>> getChatHistory(
            @PathVariable Long userId,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(chatService.getChatHistory(userDetails.getUsername(), userId));
    }

    @PostMapping("/{userId}")
    public ResponseEntity<ChatMessageDTO> sendMessage(
            @PathVariable Long userId,
            @RequestBody Map<String, String> payload,
            @AuthenticationPrincipal UserDetails userDetails) {
        String content = payload.get("content");
        if (content == null || content.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(chatService.sendMessage(userDetails.getUsername(), userId, content));
    }
}
