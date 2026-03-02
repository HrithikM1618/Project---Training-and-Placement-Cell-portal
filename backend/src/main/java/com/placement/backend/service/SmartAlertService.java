package com.placement.backend.service;
// Service for generating smart job alerts for students

import com.placement.backend.domain.Job;
import com.placement.backend.domain.Notification;
import com.placement.backend.domain.StudentProfile;
import com.placement.backend.repository.StudentProfileRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SmartAlertService {

    private static final Logger log = LoggerFactory.getLogger(SmartAlertService.class);

    private final StudentProfileRepository profileRepository;
    private final AiMatchingService aiMatchingService;
    private final NotificationService notificationService;

    public SmartAlertService(StudentProfileRepository profileRepository,
            AiMatchingService aiMatchingService,
            NotificationService notificationService) {
        this.profileRepository = profileRepository;
        this.aiMatchingService = aiMatchingService;
        this.notificationService = notificationService;
    }

    @Async
    public void processNewJob(Job job) {
        log.info("Processing smart alerts for new job: {}", job.getTitle());

        // Fetch all students who have a completed profile
        List<StudentProfile> profiles = profileRepository.findAll();

        for (StudentProfile profile : profiles) {
            try {
                double matchScore = aiMatchingService.calculateMatchScore(profile, job);

                if (matchScore >= 90.0) {
                    log.info("Perfect Match Found! Score: {} for student: {}", matchScore, profile.getUser().getName());

                    String message = String.format(
                            "🚀 **Perfect Match Detected!** You have a %.0f%% match for the new '%s' role at %s. Apply now before it's too late!",
                            matchScore, job.getTitle(), job.getCompany().getName());

                    notificationService.sendToUser(profile.getUser().getId(), message,
                            Notification.NotificationType.SMART_MATCH);
                }
            } catch (Exception e) {
                log.error("Error processing smart alert for student {}: {}", profile.getUser().getId(), e.getMessage());
            }
        }
    }
}
