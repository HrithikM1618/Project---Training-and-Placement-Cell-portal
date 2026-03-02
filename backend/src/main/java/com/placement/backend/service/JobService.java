package com.placement.backend.service;

import com.placement.backend.domain.Job;
import com.placement.backend.domain.JobStatus;
import com.placement.backend.domain.User;
import com.placement.backend.dto.ProbabilityDTO;
import com.placement.backend.dto.ResumeAtsDTO;
import com.placement.backend.repository.JobRepository;
import com.placement.backend.repository.StudentProfileRepository;
import com.placement.backend.repository.UserRepository;
import com.placement.backend.domain.StudentProfile;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Objects;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final AiMatchingService aiMatchingService;
    private final StudentProfileRepository profileRepository;
    private final AtsGraderService atsGraderService;
    private final SmartAlertService smartAlertService;

    public JobService(JobRepository jobRepository, UserRepository userRepository,
            AiMatchingService aiMatchingService,
            StudentProfileRepository profileRepository,
            AtsGraderService atsGraderService,
            SmartAlertService smartAlertService) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.aiMatchingService = aiMatchingService;
        this.profileRepository = profileRepository;
        this.atsGraderService = atsGraderService;
        this.smartAlertService = smartAlertService;
    }

    public List<Job> getAllOpenJobs() {
        return jobRepository.findByStatus(JobStatus.OPEN);
    }

    public List<Job> searchJobs(String query) {
        if (query == null || query.isBlank()) {
            return getAllOpenJobs();
        }
        return jobRepository.findByTitleContainingIgnoreCaseOrLocationContainingIgnoreCaseAndStatus(query, query,
                JobStatus.OPEN);
    }

    public List<Job> getJobsByCompany(String email) {
        User company = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Company not found"));
        return jobRepository.findByCompanyId(company.getId());
    }

    public Job createJob(Job job, String email) {
        User company = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Company not found"));
        job.setCompany(company);
        job.setStatus(JobStatus.OPEN); // Default status
        Job savedJob = jobRepository.save(job);

        // Trigger smart alerts asynchronously
        smartAlertService.processNewJob(savedJob);

        return savedJob;
    }

    public Job getJobById(Long id) {
        Objects.requireNonNull(id);
        return jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
    }

    public ProbabilityDTO predictProbability(Long jobId, String userEmail) {
        Job job = getJobById(jobId);
        User student = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        StudentProfile profile = null;
        try {
            profile = profileRepository.findByUserId(student.getId()).orElse(null);
        } catch (Exception e) {
        }

        return aiMatchingService.predictProbability(profile, job);
    }

    public ResumeAtsDTO calculateAtsScore(Long jobId, String userEmail) {
        Job job = getJobById(jobId);
        User student = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        StudentProfile profile = profileRepository.findByUserId(student.getId())
                .orElseThrow(
                        () -> new RuntimeException("Student profile not found. Please complete your profile first."));

        return atsGraderService.calculateAtsScore(profile, job);
    }

    public void deleteJob(Long jobId, String email) {
        Objects.requireNonNull(jobId);
        User company = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Company not found"));
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        if (!job.getCompany().getId().equals(company.getId())) {
            throw new AccessDeniedException("You do not own this job posting");
        }
        jobRepository.deleteById(jobId);
    }

    public Job updateJobStatus(Long jobId, JobStatus status, String email) {
        Objects.requireNonNull(jobId);
        Objects.requireNonNull(status);
        User company = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Company not found"));
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        if (!job.getCompany().getId().equals(company.getId())) {
            throw new AccessDeniedException("You do not own this job posting");
        }
        job.setStatus(status);
        return jobRepository.save(job);
    }

    public Job updateJob(Long jobId, Job updatedData, String email) {
        Objects.requireNonNull(jobId);
        User company = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Company not found"));
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        if (!job.getCompany().getId().equals(company.getId())) {
            throw new AccessDeniedException("You do not own this job posting");
        }
        Optional.ofNullable(updatedData.getTitle()).ifPresent(job::setTitle);
        Optional.ofNullable(updatedData.getDescription()).ifPresent(job::setDescription);
        Optional.ofNullable(updatedData.getLocation()).ifPresent(job::setLocation);
        Optional.ofNullable(updatedData.getSalary()).ifPresent(job::setSalary);
        Optional.ofNullable(updatedData.getRequirements()).ifPresent(job::setRequirements);
        Optional.ofNullable(updatedData.getDeadline()).ifPresent(job::setDeadline);
        return jobRepository.save(job);
    }

    public List<Job> getAllJobsForAdmin() {
        return jobRepository.findAll();
    }
}
