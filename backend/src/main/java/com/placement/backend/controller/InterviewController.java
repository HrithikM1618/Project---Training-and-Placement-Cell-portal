package com.placement.backend.controller;
// Controller for interview management

import com.placement.backend.domain.Interview;
import com.placement.backend.service.InterviewService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/interviews")
@Tag(name = "Interviews", description = "Interview scheduling and management")
public class InterviewController {

    private final InterviewService interviewService;

    public InterviewController(InterviewService interviewService) {
        this.interviewService = interviewService;
    }

    @PostMapping
    @Operation(summary = "Schedule an interview for an application")
    public ResponseEntity<Interview> schedule(@RequestBody Map<String, Object> body) {
        Long applicationId = Long.valueOf(body.get("applicationId").toString());
        LocalDateTime scheduledAt = LocalDateTime.parse(body.get("scheduledAt").toString());
        String meetLink = body.getOrDefault("meetLink", "").toString();
        String notes = body.getOrDefault("notes", "").toString();
        return ResponseEntity.ok(interviewService.scheduleInterview(applicationId, scheduledAt, meetLink, notes));
    }

    @GetMapping("/my")
    @Operation(summary = "Get interviews for the logged-in student")
    public ResponseEntity<List<Interview>> getMyInterviews(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(interviewService.getStudentInterviews(userDetails.getUsername()));
    }

    @GetMapping("/company")
    @Operation(summary = "Get all interviews scheduled by the logged-in company")
    public ResponseEntity<List<Interview>> getCompanyInterviews(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(interviewService.getCompanyInterviews(userDetails.getUsername()));
    }

    @PutMapping("/{id}/cancel")
    @Operation(summary = "Cancel an interview")
    public ResponseEntity<Interview> cancel(@PathVariable Long id) {
        return ResponseEntity.ok(interviewService.updateStatus(id, Interview.InterviewStatus.CANCELLED));
    }

    @PutMapping("/{id}/complete")
    @Operation(summary = "Mark interview as completed")
    public ResponseEntity<Interview> complete(@PathVariable Long id) {
        return ResponseEntity.ok(interviewService.updateStatus(id, Interview.InterviewStatus.COMPLETED));
    }

    @PostMapping("/{id}/feedback")
    @Operation(summary = "Submit interview feedback and rating")
    public ResponseEntity<Interview> submitFeedback(
            @PathVariable Long id,
            @RequestBody Map<String, Object> body) {
        String feedback = body.get("feedback").toString();
        Integer rating = Integer.valueOf(body.get("rating").toString());
        return ResponseEntity.ok(interviewService.submitFeedback(id, feedback, rating));
    }
}
