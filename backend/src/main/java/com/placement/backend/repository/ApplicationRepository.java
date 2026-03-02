package com.placement.backend.repository;
// Repository for job applications

import com.placement.backend.domain.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<JobApplication, Long> {
    List<JobApplication> findByStudentId(Long studentId);

    List<JobApplication> findByJobId(Long jobId);

    boolean existsByJobIdAndStudentId(Long jobId, Long studentId);

    long countByStatus(com.placement.backend.domain.ApplicationStatus status);
}
