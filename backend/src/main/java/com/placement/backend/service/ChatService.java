package com.placement.backend.service;

import com.placement.backend.domain.ChatMessage;
import com.placement.backend.domain.User;
import com.placement.backend.dto.ChatContactDTO;
import com.placement.backend.dto.ChatMessageDTO;
import com.placement.backend.repository.ChatRepository;
import com.placement.backend.repository.UserRepository;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
public class ChatService {

        private final ChatRepository chatRepository;
        private final UserRepository userRepository;

        public ChatService(ChatRepository chatRepository, UserRepository userRepository) {
                this.chatRepository = chatRepository;
                this.userRepository = userRepository;
        }

        public List<ChatMessageDTO> getChatHistory(String currentUserEmail, Long otherUserId) {
                User currentUser = getUserByEmail(currentUserEmail);
                User otherUser = getUserById(otherUserId);

                List<ChatMessage> messages = chatRepository.findChatHistory(currentUser.getId(), otherUser.getId());

                return messages.stream()
                                .map(msg -> mapToDto(msg, currentUser.getId()))
                                .collect(Collectors.toList());
        }

        public ChatMessageDTO sendMessage(String senderEmail, Long receiverId, String content) {
                User sender = getUserByEmail(senderEmail);
                User receiver = getUserById(receiverId);

                ChatMessage message = new ChatMessage(sender, receiver, content);
                ChatMessage savedMessage = chatRepository.save(message);

                return mapToDto(savedMessage, sender.getId());
        }

        public List<ChatContactDTO> getRecentContacts(String userEmail) {
                User currentUser = getUserByEmail(userEmail);
                List<Long> contactIds = chatRepository.findRecentContactUserIds(currentUser.getId());

                List<ChatContactDTO> contacts = new ArrayList<>();

                for (Long contactId : contactIds) {
                        User contactUser = getUserById(contactId);

                        // Get the latest message between them to show in the contact list
                        List<ChatMessage> history = chatRepository.findChatHistory(currentUser.getId(), contactId);
                        if (!history.isEmpty()) {
                                ChatMessage lastMsg = history.get(history.size() - 1);
                                contacts.add(new ChatContactDTO(
                                                contactUser.getId(),
                                                contactUser.getName(),
                                                contactUser.getRole(),
                                                lastMsg.getContent(),
                                                lastMsg.getTimestamp()));
                        } else {
                                contacts.add(new ChatContactDTO(
                                                contactUser.getId(),
                                                contactUser.getName(),
                                                contactUser.getRole(),
                                                "No messages yet",
                                                LocalDateTime.MIN));
                        }
                }

                // Sort contacts by most recent message
                contacts.sort(Comparator.comparing(ChatContactDTO::getLastMessageTimestamp).reversed());
                return contacts;
        }

        private ChatMessageDTO mapToDto(ChatMessage msg, Long currentUserId) {
                boolean isMe = msg.getSender().getId().equals(currentUserId);
                return new ChatMessageDTO(
                                msg.getId(),
                                msg.getSender().getId(),
                                msg.getReceiver().getId(),
                                msg.getContent(),
                                msg.getTimestamp(),
                                isMe);
        }

        private User getUserByEmail(String email) {
                return userRepository.findByEmail(email)
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        }

        private User getUserById(Long id) {
                Objects.requireNonNull(id, "User ID cannot be null");
                return userRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("User not found"));
        }
}
