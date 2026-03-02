package com.placement.backend.controller;

import com.placement.backend.domain.CompanyProfile;
import com.placement.backend.domain.StudentProfile;
import com.placement.backend.service.ProfileService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/profile")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping("/student")
    public ResponseEntity<StudentProfile> getStudentProfile(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(profileService.getStudentProfile(userDetails.getUsername()));
    }

    @PutMapping("/student")
    public ResponseEntity<StudentProfile> updateStudentProfile(
            @RequestBody StudentProfile profile,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(profileService.updateStudentProfile(profile, userDetails.getUsername()));
    }

    @GetMapping("/company")
    public ResponseEntity<CompanyProfile> getCompanyProfile(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(profileService.getCompanyProfile(userDetails.getUsername()));
    }

    @PutMapping("/company")
    public ResponseEntity<CompanyProfile> updateCompanyProfile(
            @RequestBody CompanyProfile profile,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(profileService.updateCompanyProfile(profile, userDetails.getUsername()));
    }
}
