package com.placement.backend.controller;

import com.placement.backend.domain.Job;
import com.placement.backend.domain.JobStatus;
import com.placement.backend.service.JobService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @GetMapping
    public ResponseEntity<List<Job>> getAllOpenJobs(@RequestParam(required = false) String search) {
        if (search != null && !search.isBlank()) {
            return ResponseEntity.ok(jobService.searchJobs(search));
        }
        return ResponseEntity.ok(jobService.getAllOpenJobs());
    }

    @GetMapping("/student/jobs")
    public ResponseEntity<List<Job>> getStudentJobs() {
        return ResponseEntity.ok(jobService.getAllOpenJobs());
    }

    @GetMapping("/my-jobs")
    public ResponseEntity<List<Job>> getMyJobs(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(jobService.getJobsByCompany(userDetails.getUsername()));
    }

    @PostMapping
    public ResponseEntity<Job> createJob(
            @RequestBody Job job,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(jobService.createJob(job, userDetails.getUsername()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Job> getJobById(@PathVariable Long id) {
        return ResponseEntity.ok(jobService.getJobById(id));
    }

    @GetMapping("/{id}/prediction")
    public ResponseEntity<com.placement.backend.dto.ProbabilityDTO> getJobPrediction(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(jobService.predictProbability(id, userDetails.getUsername()));
    }

    @GetMapping("/{id}/ats-score")
    public ResponseEntity<com.placement.backend.dto.ResumeAtsDTO> getJobAtsScore(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(jobService.calculateAtsScore(id, userDetails.getUsername()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJob(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        jobService.deleteJob(id, userDetails.getUsername());
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Job> updateJob(
            @PathVariable Long id,
            @RequestBody Job job,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(jobService.updateJob(id, job, userDetails.getUsername()));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Job> updateJobStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal UserDetails userDetails) {
        JobStatus status = JobStatus.valueOf(body.get("status"));
        return ResponseEntity.ok(jobService.updateJobStatus(id, status, userDetails.getUsername()));
    }
}
