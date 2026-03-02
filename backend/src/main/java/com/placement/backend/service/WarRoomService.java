package com.placement.backend.service;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class WarRoomService {

    private final SimpMessagingTemplate messagingTemplate;

    public WarRoomService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    public void broadcastPlacement(String studentName, String companyName, String role) {
        WarRoomEvent event = new WarRoomEvent(
                "PLACEMENT",
                studentName + " just got placed at " + companyName + " as " + role + "!",
                studentName,
                companyName,
                LocalDateTime.now());
        messagingTemplate.convertAndSend("/topic/war-room", event);
    }

    public void broadcastInterview(String studentName, String companyName, LocalDateTime scheduledAt) {
        WarRoomEvent event = new WarRoomEvent(
                "INTERVIEW",
                "New interview scheduled: " + studentName + " with " + companyName,
                studentName,
                companyName,
                LocalDateTime.now());
        messagingTemplate.convertAndSend("/topic/war-room", event);
    }

    public void broadcastManualMessage(String message, String sender) {
        WarRoomEvent event = new WarRoomEvent(
                "ANNOUNCEMENT",
                message,
                sender,
                "System",
                LocalDateTime.now());
        messagingTemplate.convertAndSend("/topic/war-room", event);
    }

    public void broadcastGlobalCelebration(String message) {
        WarRoomEvent event = new WarRoomEvent(
                "CELEBRATION",
                message,
                "System",
                "Global",
                LocalDateTime.now());
        messagingTemplate.convertAndSend("/topic/war-room", event);
    }

    public static class WarRoomEvent {
        private String type; // PLACEMENT, INTERVIEW
        private String message;
        private String studentName;
        private String companyName;
        private LocalDateTime timestamp;

        public WarRoomEvent() {
        }

        public WarRoomEvent(String type, String message, String studentName, String companyName,
                LocalDateTime timestamp) {
            this.type = type;
            this.message = message;
            this.studentName = studentName;
            this.companyName = companyName;
            this.timestamp = timestamp;
        }

        public String getType() {
            return type;
        }

        public void setType(String type) {
            this.type = type;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }

        public String getStudentName() {
            return studentName;
        }

        public void setStudentName(String studentName) {
            this.studentName = studentName;
        }

        public String getCompanyName() {
            return companyName;
        }

        public void setCompanyName(String companyName) {
            this.companyName = companyName;
        }

        public LocalDateTime getTimestamp() {
            return timestamp;
        }

        public void setTimestamp(LocalDateTime timestamp) {
            this.timestamp = timestamp;
        }
    }
}
