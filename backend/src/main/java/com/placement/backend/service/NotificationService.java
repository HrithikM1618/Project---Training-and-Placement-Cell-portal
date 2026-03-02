package com.placement.backend.service;

import com.placement.backend.domain.*;
import com.placement.backend.repository.NotificationRepository;
import com.placement.backend.repository.UserRepository;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Objects;

@Service
public class NotificationService {

        private final NotificationRepository notificationRepository;
        private final UserRepository userRepository;
        private final SimpMessagingTemplate messagingTemplate;

        public NotificationService(NotificationRepository notificationRepository,
                        UserRepository userRepository, SimpMessagingTemplate messagingTemplate) {
                this.notificationRepository = notificationRepository;
                this.userRepository = userRepository;
                this.messagingTemplate = messagingTemplate;
        }

        /** Save & push a notification to a specific user via WebSocket */
        @Transactional
        public void sendToUser(Long userId, String message, Notification.NotificationType type) {
                Objects.requireNonNull(userId);
                User user = userRepository.findById(userId)
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

                Notification notification = new Notification(user, message, type);
                notificationRepository.save(notification);

                // Push real-time via WebSocket
                messagingTemplate.convertAndSendToUser(
                                Objects.requireNonNull(user.getEmail()),
                                "/queue/notifications",
                                Objects.requireNonNull(Map.of("message", message, "type", type.name(), "id",
                                                Objects.requireNonNull(notification.getId()))));

                // Also update badge count
                long unreadCount = notificationRepository.countByUserAndReadFalse(user);
                messagingTemplate.convertAndSendToUser(
                                Objects.requireNonNull(user.getEmail()),
                                "/queue/notification-count",
                                Objects.requireNonNull(Map.of("count", unreadCount)));
        }

        public List<Notification> getNotifications(String userEmail) {
                User user = userRepository.findByEmail(userEmail)
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
                return notificationRepository.findByUserOrderByCreatedAtDesc(user);
        }

        public long getUnreadCount(String userEmail) {
                User user = userRepository.findByEmail(userEmail)
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
                return notificationRepository.countByUserAndReadFalse(user);
        }

        @Transactional
        public void markAllRead(String userEmail) {
                User user = userRepository.findByEmail(userEmail)
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
                notificationRepository.markAllReadByUser(user);
        }
}
