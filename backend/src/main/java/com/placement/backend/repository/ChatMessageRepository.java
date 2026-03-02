package com.placement.backend.repository;

import com.placement.backend.domain.ChatMessage;
import com.placement.backend.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {

    @Query("SELECT m FROM ChatMessage m WHERE (m.sender = :user1 AND m.receiver = :user2) OR (m.sender = :user2 AND m.receiver = :user1) ORDER BY m.timestamp ASC")
    List<ChatMessage> findChatHistory(@Param("user1") User user1, @Param("user2") User user2);

    @Query("SELECT DISTINCT u FROM User u WHERE u IN (SELECT m.sender FROM ChatMessage m WHERE m.receiver = :user) OR u IN (SELECT m.receiver FROM ChatMessage m WHERE m.sender = :user)")
    List<User> findChattedUsers(@Param("user") User user);
}
