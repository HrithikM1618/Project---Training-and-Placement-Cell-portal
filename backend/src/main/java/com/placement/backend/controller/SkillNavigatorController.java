package com.placement.backend.controller;

import com.placement.backend.domain.StudentProfile;
import com.placement.backend.domain.User;
import com.placement.backend.repository.StudentProfileRepository;
import com.placement.backend.repository.UserRepository;
import com.placement.backend.service.SkillGapService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/navigator")
@Tag(name = "Skill Navigator", description = "AI-powered skill gap analysis and career roadmap")
public class SkillNavigatorController {

    private final SkillGapService skillGapService;
    private final StudentProfileRepository profileRepository;
    private final UserRepository userRepository;

    public SkillNavigatorController(SkillGapService skillGapService,
            StudentProfileRepository profileRepository,
            UserRepository userRepository) {
        this.skillGapService = skillGapService;
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/heatmap")
    public ResponseEntity<Map<String, Object>> getSkillHeatmap(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        StudentProfile profile = profileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Student profile not found. Please complete your profile."));

        return ResponseEntity.ok(skillGapService.calculateHeatmapData(profile));
    }
}
