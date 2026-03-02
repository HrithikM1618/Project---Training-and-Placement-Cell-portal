package com.placement.backend.controller;

import com.placement.backend.domain.Assessment;
import com.placement.backend.dto.AssessmentDTO;
import com.placement.backend.service.AssessmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/assessments")
public class AssessmentController {

    private final AssessmentService assessmentService;

    public AssessmentController(AssessmentService assessmentService) {
        this.assessmentService = assessmentService;
    }

    @PostMapping("/create")
    @PreAuthorize("hasRole('COMPANY')")
    public ResponseEntity<AssessmentDTO> createAssessment(@RequestBody AssessmentDTO dto) {
        Assessment saved = assessmentService.createAssessment(dto);
        // We can just return the DTO stripped back, but to save boilerplate we return
        // ok.
        dto.setId(saved.getId());
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/job/{jobId}")
    @PreAuthorize("hasAnyRole('STUDENT', 'COMPANY')")
    public ResponseEntity<AssessmentDTO> getAssessmentByJobId(@PathVariable Long jobId) {
        return ResponseEntity.ok(assessmentService.getAssessmentByJobId(jobId));
    }

    @PostMapping("/submit/{applicationId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<Double> submitAssessment(
            @PathVariable Long applicationId,
            @RequestBody Map<Long, String> answers) {
        Double score = assessmentService.submitAssessment(applicationId, answers);
        return ResponseEntity.ok(score);
    }
}
