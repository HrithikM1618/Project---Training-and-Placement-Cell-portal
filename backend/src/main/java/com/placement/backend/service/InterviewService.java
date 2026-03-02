package com.placement.backend.service;

import com.placement.backend.domain.*;
import com.placement.backend.repository.ApplicationRepository;
import com.placement.backend.repository.InterviewRepository;
import com.placement.backend.repository.UserRepository;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Objects;

@Service
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final WarRoomService warRoomService;

    public InterviewService(InterviewRepository interviewRepository,
            ApplicationRepository applicationRepository, UserRepository userRepository,
            NotificationService notificationService, WarRoomService warRoomService) {
        this.interviewRepository = interviewRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
        this.warRoomService = warRoomService;
    }

    @Transactional
    public Interview scheduleInterview(Long applicationId, LocalDateTime scheduledAt,
            String meetLink, String notes) {
        Objects.requireNonNull(applicationId);
        JobApplication application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        Interview interview = new Interview();
        interview.setApplication(application);
        interview.setScheduledAt(scheduledAt);
        interview.setMeetLink(meetLink);
        interview.setNotes(notes);
        Interview saved = interviewRepository.save(interview);

        // Notify student via WebSocket + email
        User student = application.getStudent();
        String jobTitle = application.getJob().getTitle();
        String formattedDate = scheduledAt.format(DateTimeFormatter.ofPattern("dd MMM yyyy, HH:mm"));
        String notifMsg = "Interview scheduled for '" + jobTitle + "' on " + formattedDate;
        notificationService.sendToUser(student.getId(), notifMsg, Notification.NotificationType.SUCCESS);

        // Broadcast to War Room
        warRoomService.broadcastInterview(
                student.getName(),
                application.getJob().getCompany().getName(),
                scheduledAt);

        return saved;
    }

    public List<Interview> getStudentInterviews(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return interviewRepository.findByStudentId(user.getId());
    }

    public List<Interview> getCompanyInterviews(String companyEmail) {
        User company = userRepository.findByEmail(companyEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return interviewRepository.findByCompanyId(company.getId());
    }

    @Transactional
    public Interview updateStatus(Long interviewId, Interview.InterviewStatus status) {
        Objects.requireNonNull(interviewId);
        Objects.requireNonNull(status);
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new RuntimeException("Interview not found"));
        interview.setStatus(status);
        return interviewRepository.save(interview);
    }

    @Transactional
    public Interview submitFeedback(Long interviewId, String feedback, Integer rating) {
        Objects.requireNonNull(interviewId);
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new RuntimeException("Interview not found"));

        interview.setFeedback(feedback);
        interview.setRating(rating);
        interview.setStatus(Interview.InterviewStatus.COMPLETED);

        return interviewRepository.save(interview);
    }
}
