package com.placement.backend.repository;

import com.placement.backend.domain.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatRepository extends JpaRepository<ChatMessage, Long> {

        @Query("SELECT m FROM ChatMessage m WHERE (m.sender.id = :user1Id AND m.receiver.id = :user2Id) " +
                        "OR (m.sender.id = :user2Id AND m.receiver.id = :user1Id) ORDER BY m.timestamp ASC")
        List<ChatMessage> findChatHistory(@Param("user1Id") Long user1Id, @Param("user2Id") Long user2Id);

        @Query(value = "SELECT DISTINCT " +
                        "CASE WHEN sender_id = :userId THEN receiver_id ELSE sender_id END as contact_id " +
                        "FROM chat_messages WHERE sender_id = :userId OR receiver_id = :userId", nativeQuery = true)
        List<Long> findRecentContactUserIds(@Param("userId") Long userId);
}
