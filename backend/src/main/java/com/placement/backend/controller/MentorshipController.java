package com.placement.backend.controller;

import com.placement.backend.dto.AlumniRecommendationDTO;
import com.placement.backend.service.AlumniService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/mentorship")
public class MentorshipController {

    private final AlumniService alumniService;

    public MentorshipController(AlumniService alumniService) {
        this.alumniService = alumniService;
    }

    @GetMapping("/recommendations")
    public ResponseEntity<List<AlumniRecommendationDTO>> getRecommendedMentors(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(alumniService.getRecommendedMentors(userDetails.getUsername()));
    }
}
