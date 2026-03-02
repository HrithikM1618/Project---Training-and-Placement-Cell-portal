package com.placement.backend.controller;

import com.placement.backend.domain.Job;
import com.placement.backend.domain.StudentProfile;
import com.placement.backend.dto.ResumeAtsDTO;
import com.placement.backend.repository.JobRepository;
import com.placement.backend.repository.StudentProfileRepository;
import com.placement.backend.service.AtsGraderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Objects;

@RestController
@RequestMapping("/api/v1/ats")
@Tag(name = "ATS Scoring", description = "Endpoints for resume optimization and JD matching")
public class AtsController {

    private final AtsGraderService atsGraderService;
    private final JobRepository jobRepository;
    private final StudentProfileRepository profileRepository;

    public AtsController(AtsGraderService atsGraderService,
            JobRepository jobRepository,
            StudentProfileRepository profileRepository) {
        this.atsGraderService = atsGraderService;
        this.jobRepository = jobRepository;
        this.profileRepository = profileRepository;
    }

    @GetMapping("/check")
    @Operation(summary = "Calculate ATS score between student resume and a specific job")
    public ResponseEntity<ResumeAtsDTO> checkAtsScore(
            @RequestParam Long jobId,
            @RequestParam Long studentId) {

        Objects.requireNonNull(jobId);
        Objects.requireNonNull(studentId);

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        StudentProfile profile = profileRepository.findByUserId(studentId)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        return ResponseEntity.ok(atsGraderService.calculateAtsScore(profile, job));
    }
}
