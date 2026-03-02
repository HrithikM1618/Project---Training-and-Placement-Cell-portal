package com.placement.backend.controller;

import com.placement.backend.dto.CandidateRankingDTO;
import com.placement.backend.service.CandidateRankingService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/ai/ranking")
@PreAuthorize("hasAuthority('ADMIN') or hasAuthority('COMPANY')")
public class AiRankingController {

    private final CandidateRankingService candidateRankingService;

    public AiRankingController(CandidateRankingService candidateRankingService) {
        this.candidateRankingService = candidateRankingService;
    }

    @GetMapping("/jobs/{jobId}")
    public ResponseEntity<List<CandidateRankingDTO>> getRankedCandidates(@PathVariable Long jobId) {
        return ResponseEntity.ok(candidateRankingService.rankCandidatesForJob(jobId));
    }
}
