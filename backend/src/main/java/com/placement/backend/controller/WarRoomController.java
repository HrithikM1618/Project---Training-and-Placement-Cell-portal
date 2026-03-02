package com.placement.backend.controller;

import com.placement.backend.service.WarRoomService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/war-room")
public class WarRoomController {

    private final WarRoomService warRoomService;

    public WarRoomController(WarRoomService warRoomService) {
        this.warRoomService = warRoomService;
    }

    @PostMapping("/broadcast")
    @PreAuthorize("hasAnyRole('ADMIN', 'COMPANY')")
    public ResponseEntity<Void> broadcastManualMessage(
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal UserDetails userDetails) {
        String message = body.get("message");
        if (message == null || message.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        warRoomService.broadcastManualMessage(message, userDetails.getUsername());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/celebrate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> broadcastCelebration(@RequestBody Map<String, String> body) {
        String message = body.get("message");
        if (message == null || message.trim().isEmpty()) {
            message = "A global celebration has been triggered! 🎉";
        }
        warRoomService.broadcastGlobalCelebration(message);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/seed-placement")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> seedPlacement() {
        warRoomService.broadcastPlacement("Hrithik S", "Google", "Senior AI Engineer");
        return ResponseEntity.ok().build();
    }
}
