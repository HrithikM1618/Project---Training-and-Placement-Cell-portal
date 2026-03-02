package com.placement.backend.controller;

import com.placement.backend.domain.Interview;
import com.placement.backend.domain.JobApplication;
import com.placement.backend.domain.StudentProfile;
import com.placement.backend.repository.InterviewRepository;
import com.placement.backend.repository.ApplicationRepository;
import com.placement.backend.repository.StudentProfileRepository;
import com.placement.backend.service.AiCoachService;
import com.placement.backend.service.AiMatchingService;
import com.placement.backend.dto.MatchAnalysisDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Objects;

@RestController
@RequestMapping("/api/v1/ai")
@Tag(name = "AI Prep & Analysis", description = "Endpoints for AI-driven coaching and matching analysis")
public class AiPrepController {

        private final AiCoachService aiCoachService;
        private final AiMatchingService aiMatchingService;
        private final InterviewRepository interviewRepository;
        private final ApplicationRepository applicationRepository;
        private final StudentProfileRepository profileRepository;

        public AiPrepController(AiCoachService aiCoachService,
                        AiMatchingService aiMatchingService,
                        InterviewRepository interviewRepository,
                        ApplicationRepository applicationRepository,
                        StudentProfileRepository profileRepository) {
                this.aiCoachService = aiCoachService;
                this.aiMatchingService = aiMatchingService;
                this.interviewRepository = interviewRepository;
                this.applicationRepository = applicationRepository;
                this.profileRepository = profileRepository;
        }

        @GetMapping("/interview/{id}/prep")
        @Operation(summary = "Get AI preparation hints for an interview")
        public ResponseEntity<Map<String, Object>> getPrepHints(@PathVariable Long id) {
                Objects.requireNonNull(id);
                Interview interview = interviewRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Interview not found"));

                Long studentId = interview.getApplication().getStudent().getId();
                StudentProfile profile = profileRepository.findByUserId(studentId)
                                .orElse(null);

                return ResponseEntity.ok(aiCoachService.generatePrepHints(interview, profile));
        }

        @GetMapping("/application/{id}/analysis")
        @Operation(summary = "Get detailed AI match analysis for an application")
        public ResponseEntity<MatchAnalysisDTO> getMatchAnalysis(@PathVariable Long id) {
                Objects.requireNonNull(id);
                JobApplication application = applicationRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Application not found"));

                Long studentId = application.getStudent().getId();
                StudentProfile profile = profileRepository.findByUserId(studentId)
                                .orElse(null);

                return ResponseEntity.ok(aiMatchingService.analyzeMatch(profile, application.getJob()));
        }
}
