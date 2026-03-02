package com.placement.backend.service;

import com.placement.backend.domain.Role;
import com.placement.backend.domain.User;
import com.placement.backend.domain.Job;
import com.placement.backend.domain.JobApplication;
import com.placement.backend.domain.ApplicationStatus;
import com.placement.backend.dto.SystemStats;
import com.placement.backend.repository.ApplicationRepository;
import com.placement.backend.repository.JobRepository;
import com.placement.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final ApplicationService applicationService;

    public AdminService(UserRepository userRepository, JobRepository jobRepository,
            ApplicationRepository applicationRepository,
            ApplicationService applicationService) {
        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.applicationService = applicationService;
    }

    public SystemStats getSystemStats() {
        return SystemStats.builder()
                .totalStudents(userRepository.countByRole(Role.STUDENT))
                .totalCompanies(userRepository.countByRole(Role.COMPANY))
                .activeJobs(jobRepository.countByStatus(com.placement.backend.domain.JobStatus.OPEN))
                .totalApplications(applicationRepository.count())
                .placements(
                        applicationRepository.countByStatus(com.placement.backend.domain.ApplicationStatus.ACCEPTED))
                .build();
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public void deleteUser(Long id) {
        Objects.requireNonNull(id);
        userRepository.deleteById(id);
    }

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    public void adminDeleteJob(Long id) {
        Objects.requireNonNull(id);
        jobRepository.deleteById(id);
    }

    public List<JobApplication> getAllApplications() {
        return applicationRepository.findAll();
    }

    @Transactional
    public JobApplication updateApplicationStatus(Long applicationId, ApplicationStatus status) {
        return applicationService.updateStatus(applicationId, status);
    }
}
