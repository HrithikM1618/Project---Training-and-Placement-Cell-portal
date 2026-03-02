package com.placement.backend.service;

import com.placement.backend.domain.JobApplication;
import com.placement.backend.domain.ApplicationStatus;
import com.placement.backend.domain.Job;
import com.placement.backend.domain.User;
import com.placement.backend.repository.ApplicationRepository;
import com.placement.backend.repository.JobRepository;
import com.placement.backend.repository.UserRepository;
import com.placement.backend.repository.StudentProfileRepository;
import com.placement.backend.domain.StudentProfile;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
// Service for handling job applications

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;
    private final AiMatchingService aiMatchingService;
    private final StudentProfileRepository studentProfileRepository;
    private final WarRoomService warRoomService;

    public ApplicationService(ApplicationRepository applicationRepository,
            JobRepository jobRepository,
            UserRepository userRepository,
            EmailService emailService,
            AiMatchingService aiMatchingService,
            StudentProfileRepository studentProfileRepository,
            WarRoomService warRoomService) {
        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.emailService = emailService;
        this.aiMatchingService = aiMatchingService;
        this.studentProfileRepository = studentProfileRepository;
        this.warRoomService = warRoomService;
    }

    public JobApplication applyForJob(Long jobId, String userEmail) {
        Objects.requireNonNull(jobId);
        User student = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (applicationRepository.existsByJobIdAndStudentId(jobId, student.getId())) {
            throw new RuntimeException("Already applied for this job");
        }

        Double matchScore = 0.0;
        try {
            Long studentId = Objects.requireNonNull(student.getId());
            StudentProfile profile = studentProfileRepository.findByUserId(studentId).orElse(null);
            if (profile != null) {
                matchScore = aiMatchingService.calculateMatchScore(profile, job);
            }
        } catch (Exception e) {
            // Ignore if matching fails intentionally
        }

        JobApplication application = JobApplication.builder()
                .job(job)
                .student(student)
                .status(ApplicationStatus.APPLIED)
                .aiMatchScore(matchScore)
                .build();
        Objects.requireNonNull(application);
        return applicationRepository.save(application);
    }

    public List<JobApplication> getMyApplications(String userEmail) {
        User student = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return applicationRepository.findByStudentId(student.getId());
    }

    public List<JobApplication> getApplicationsForJob(Long jobId) {
        Objects.requireNonNull(jobId);
        return applicationRepository.findByJobId(jobId);
    }

    public JobApplication updateStatus(Long applicationId, ApplicationStatus status) {
        Objects.requireNonNull(applicationId);
        Objects.requireNonNull(status);
        JobApplication application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        application.setStatus(status);
        Objects.requireNonNull(application);
        JobApplication savedApplication = applicationRepository.save(application);

        // Send email notification
        emailService.sendApplicationUpdate(
                savedApplication.getStudent().getEmail(),
                savedApplication.getStudent().getName(),
                savedApplication.getJob().getTitle(),
                status.toString());

        // Broadcast to War Room if placed
        if (status == ApplicationStatus.OFFER_ACCEPTED) {
            warRoomService.broadcastPlacement(
                    savedApplication.getStudent().getName(),
                    savedApplication.getJob().getCompany().getName(),
                    savedApplication.getJob().getTitle());
        }

        return savedApplication;
    }
}
