package com.placement.backend.controller;

import com.placement.backend.dto.ResumeAtsRequest;
import com.placement.backend.dto.ResumeAtsResponse;
import com.placement.backend.service.ResumeAtsService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/ai/resume")
@Tag(name = "AI Resume Optimizer", description = "AI-powered resume ATS optimization")
public class ResumeAtsController {

    private final ResumeAtsService resumeAtsService;

    public ResumeAtsController(ResumeAtsService resumeAtsService) {
        this.resumeAtsService = resumeAtsService;
    }

    @PostMapping("/optimize")
    public ResponseEntity<ResumeAtsResponse> optimizeResume(@RequestBody ResumeAtsRequest request) {
        return ResponseEntity.ok(resumeAtsService.optimizeResume(request));
    }
}
