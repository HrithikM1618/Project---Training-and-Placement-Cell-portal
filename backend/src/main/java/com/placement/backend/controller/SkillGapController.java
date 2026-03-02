package com.placement.backend.controller;

import com.placement.backend.domain.StudentProfile;
import com.placement.backend.repository.StudentProfileRepository;
import com.placement.backend.service.SkillGapService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Objects;

@RestController
@RequestMapping("/api/v1/skills")
@Tag(name = "Skill Gap Analysis", description = "Endpoints for analyzing skill alignment with market demand")
public class SkillGapController {

    private final SkillGapService skillGapService;
    private final StudentProfileRepository profileRepository;

    public SkillGapController(SkillGapService skillGapService, StudentProfileRepository profileRepository) {
        this.skillGapService = skillGapService;
        this.profileRepository = profileRepository;
    }

    @GetMapping("/analysis/{studentId}")
    @Operation(summary = "Get radar chart data and top gaps for a student")
    public ResponseEntity<Map<String, Object>> getSkillGapAnalysis(@PathVariable Long studentId) {
        Objects.requireNonNull(studentId);
        StudentProfile profile = profileRepository.findByUserId(studentId)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        return ResponseEntity.ok(skillGapService.calculateHeatmapData(profile));
    }
}
