package com.placement.backend.service;

import com.placement.backend.domain.JobApplication;
import com.placement.backend.domain.ApplicationStatus;
import com.placement.backend.domain.OfferLetter;
import com.placement.backend.domain.User;
import com.placement.backend.repository.ApplicationRepository;
import com.placement.backend.repository.OfferLetterRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

@Service
public class OfferLetterService {

    private final OfferLetterRepository offerLetterRepository;
    private final ApplicationRepository applicationRepository;

    public OfferLetterService(OfferLetterRepository offerLetterRepository,
            ApplicationRepository applicationRepository) {
        this.offerLetterRepository = offerLetterRepository;
        this.applicationRepository = applicationRepository;
    }

    @Transactional
    public OfferLetter generateOffer(Long applicationId, User company, Double baseSalary, LocalDateTime joiningDate,
            String additionalTerms) {
        Objects.requireNonNull(applicationId);
        JobApplication application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        if (!application.getJob().getCompany().getId().equals(company.getId())) {
            throw new RuntimeException("Unauthorized: Cannot generate offer for a job not owned by you");
        }

        if (application.getStatus() == ApplicationStatus.REJECTED) {
            throw new RuntimeException("Cannot generate an offer for a rejected application");
        }

        if (offerLetterRepository.findByApplicationId(applicationId) != null) {
            throw new RuntimeException("An offer letter already exists for this application");
        }

        User student = application.getStudent();

        OfferLetter offer = new OfferLetter(application, company, student, baseSalary, joiningDate, additionalTerms);

        application.setStatus(ApplicationStatus.OFFERED);
        applicationRepository.save(application);

        return offerLetterRepository.save(offer);
    }

    public List<OfferLetter> getStudentOffers(Long studentId) {
        Objects.requireNonNull(studentId);
        return offerLetterRepository.findByStudentId(studentId);
    }

    public List<OfferLetter> getCompanyOffers(Long companyId) {
        Objects.requireNonNull(companyId);
        return offerLetterRepository.findByCompanyId(companyId);
    }

    public OfferLetter getOfferDetails(Long offerId) {
        Objects.requireNonNull(offerId);
        return offerLetterRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Offer not found"));
    }

    public OfferLetter getOfferByApplication(Long applicationId) {
        Objects.requireNonNull(applicationId);
        return offerLetterRepository.findByApplicationId(applicationId);
    }

    @Transactional
    public OfferLetter acceptOffer(Long offerId, User student, String signature) {
        Objects.requireNonNull(offerId);
        OfferLetter offer = getOfferDetails(offerId);

        if (!offer.getStudent().getId().equals(student.getId())) {
            throw new RuntimeException("Unauthorized: Cannot accept an offer not addressed to you");
        }

        if (offer.getStatus() != OfferLetter.OfferStatus.PENDING) {
            throw new RuntimeException("Offer is no longer pending");
        }

        offer.setStatus(OfferLetter.OfferStatus.ACCEPTED);
        offer.setStudentSignature(signature);
        offer.setSignedAt(LocalDateTime.now());

        JobApplication application = offer.getApplication();
        application.setStatus(ApplicationStatus.OFFER_ACCEPTED);
        applicationRepository.save(application);

        return offerLetterRepository.save(offer);
    }

    @Transactional
    public OfferLetter rejectOffer(Long offerId, User student) {
        Objects.requireNonNull(offerId);
        OfferLetter offer = getOfferDetails(offerId);

        if (!offer.getStudent().getId().equals(student.getId())) {
            throw new RuntimeException("Unauthorized: Cannot reject an offer not addressed to you");
        }

        if (offer.getStatus() != OfferLetter.OfferStatus.PENDING) {
            throw new RuntimeException("Offer is no longer pending");
        }

        offer.setStatus(OfferLetter.OfferStatus.REJECTED);

        JobApplication application = offer.getApplication();
        application.setStatus(ApplicationStatus.OFFER_REJECTED);
        applicationRepository.save(application);

        return offerLetterRepository.save(offer);
    }
}
