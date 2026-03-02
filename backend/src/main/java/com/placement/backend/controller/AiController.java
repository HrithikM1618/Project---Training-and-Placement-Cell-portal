package com.placement.backend.controller;

import com.placement.backend.domain.User;
import com.placement.backend.dto.AiMentorRequest;
import com.placement.backend.dto.AiMentorResponse;
import com.placement.backend.repository.UserRepository;
import com.placement.backend.service.AiMentorService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai")
@Tag(name = "AI Mentor", description = "AI-powered career guidance and interview prep")
public class AiController {

    private final AiMentorService aiMentorService;
    private final UserRepository userRepository;

    public AiController(AiMentorService aiMentorService, UserRepository userRepository) {
        this.aiMentorService = aiMentorService;
        this.userRepository = userRepository;
    }

    @PostMapping("/mentor")
    public ResponseEntity<AiMentorResponse> getMentorAdvice(
            @RequestBody AiMentorRequest request,
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ResponseEntity.ok(aiMentorService.generateAdvice(user, request.getMessage()));
    }
}
