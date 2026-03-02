package com.placement.backend.controller;

import com.placement.backend.domain.ExperiencePost;
import com.placement.backend.domain.MentorshipRequest;
import com.placement.backend.domain.ReferralOpportunity;
import com.placement.backend.domain.User;
import com.placement.backend.dto.ExperiencePostDTO;
import com.placement.backend.dto.SkillEndorsementDTO;
import com.placement.backend.service.AlumniService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/alumni")
public class AlumniController {

    private final AlumniService alumniService;

    public AlumniController(AlumniService alumniService) {
        this.alumniService = alumniService;
    }

    @GetMapping("/directory")
    public ResponseEntity<List<User>> getAlumniDirectory() {
        return ResponseEntity.ok(alumniService.getAllAlumni());
    }

    @GetMapping("/referrals")
    public ResponseEntity<List<ReferralOpportunity>> getAllReferrals() {
        return ResponseEntity.ok(alumniService.getAllReferrals());
    }

    @PostMapping("/referrals")
    public ResponseEntity<ReferralOpportunity> postReferral(
            @RequestBody ReferralOpportunity referralOpportunity,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(alumniService.postReferral(referralOpportunity, userDetails.getUsername()));
    }

    @GetMapping("/referrals/me")
    public ResponseEntity<List<ReferralOpportunity>> getMyReferrals(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(alumniService.getMyReferrals(userDetails.getUsername()));
    }

    @PostMapping("/mentorship-requests/{alumniId}")
    public ResponseEntity<MentorshipRequest> requestMentorship(
            @PathVariable Long alumniId,
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity
                .ok(alumniService.requestMentorship(alumniId, body.get("message"), userDetails.getUsername()));
    }

    @GetMapping("/mentorship-requests/me/alumni")
    public ResponseEntity<List<MentorshipRequest>> getMentorshipRequestsForAlumni(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(alumniService.getMentorshipRequestsForAlumni(userDetails.getUsername()));
    }

    @GetMapping("/mentorship-requests/me/student")
    public ResponseEntity<List<MentorshipRequest>> getMentorshipRequestsForStudent(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(alumniService.getMentorshipRequestsForStudent(userDetails.getUsername()));
    }

    @PatchMapping("/mentorship-requests/{requestId}/status")
    public ResponseEntity<MentorshipRequest> updateMentorshipStatus(
            @PathVariable Long requestId,
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal UserDetails userDetails) {
        MentorshipRequest.RequestStatus status = MentorshipRequest.RequestStatus.valueOf(body.get("status"));
        return ResponseEntity.ok(alumniService.updateMentorshipStatus(requestId, status, userDetails.getUsername()));
    }

    // --- Feature 3: Experience Hub ---

    @PostMapping("/experiences")
    public ResponseEntity<ExperiencePostDTO> createExperiencePost(
            @RequestBody ExperiencePost post,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(alumniService.createExperiencePost(post, userDetails.getUsername()));
    }

    @GetMapping("/experiences")
    public ResponseEntity<List<ExperiencePostDTO>> getAllExperiences() {
        return ResponseEntity.ok(alumniService.getAllExperiencePosts());
    }

    // --- Feature 3: Skill Endorsements ---

    @PostMapping("/endorsements/{studentId}")
    public ResponseEntity<SkillEndorsementDTO> endorseStudent(
            @PathVariable Long studentId,
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal UserDetails userDetails) {
        String skillName = body.get("skillName");
        if (skillName == null || skillName.trim().isEmpty()) {
            throw new IllegalArgumentException("Skill name is required");
        }
        return ResponseEntity.ok(alumniService.endorseStudentSkill(studentId, skillName, userDetails.getUsername()));
    }

    @GetMapping("/endorsements/student/{studentId}")
    public ResponseEntity<List<SkillEndorsementDTO>> getStudentEndorsements(
            @PathVariable Long studentId) {
        return ResponseEntity.ok(alumniService.getStudentEndorsements(studentId));
    }
}
