package com.placement.backend.controller;

import com.placement.backend.domain.OfferLetter;
import com.placement.backend.domain.User;
import com.placement.backend.service.OfferLetterService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/offers")
public class OfferLetterController {

    private final OfferLetterService offerLetterService;

    public OfferLetterController(OfferLetterService offerLetterService) {
        this.offerLetterService = offerLetterService;
    }

    @PostMapping("/generate/{applicationId}")
    public ResponseEntity<OfferLetter> generateOffer(
            @PathVariable Long applicationId,
            @RequestBody Map<String, Object> payload,
            @AuthenticationPrincipal User company) {

        Double baseSalary = Double.valueOf(payload.get("baseSalary").toString());
        LocalDateTime joiningDate = LocalDateTime.parse(payload.get("joiningDate").toString());
        String additionalTerms = (String) payload.get("additionalTerms");

        OfferLetter offer = offerLetterService.generateOffer(applicationId, company, baseSalary, joiningDate,
                additionalTerms);
        return ResponseEntity.ok(offer);
    }

    @GetMapping("/me/student")
    public ResponseEntity<List<OfferLetter>> getMyOffersAsStudent(@AuthenticationPrincipal User student) {
        List<OfferLetter> offers = offerLetterService.getStudentOffers(student.getId());
        return ResponseEntity.ok(offers);
    }

    @GetMapping("/me/company")
    public ResponseEntity<List<OfferLetter>> getMyOffersAsCompany(@AuthenticationPrincipal User company) {
        List<OfferLetter> offers = offerLetterService.getCompanyOffers(company.getId());
        return ResponseEntity.ok(offers);
    }

    @GetMapping("/application/{applicationId}")
    public ResponseEntity<OfferLetter> getOfferByApplication(@PathVariable Long applicationId) {
        OfferLetter offer = offerLetterService.getOfferByApplication(applicationId);
        if (offer == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(offer);
    }

    @PatchMapping("/{offerId}/accept")
    public ResponseEntity<OfferLetter> acceptOffer(
            @PathVariable Long offerId,
            @RequestBody Map<String, String> payload,
            @AuthenticationPrincipal User student) {
        String signature = payload.get("signature");
        if (signature == null || signature.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        OfferLetter offer = offerLetterService.acceptOffer(offerId, student, signature);
        return ResponseEntity.ok(offer);
    }

    @PatchMapping("/{offerId}/reject")
    public ResponseEntity<OfferLetter> rejectOffer(
            @PathVariable Long offerId,
            @AuthenticationPrincipal User student) {
        OfferLetter offer = offerLetterService.rejectOffer(offerId, student);
        return ResponseEntity.ok(offer);
    }
}
