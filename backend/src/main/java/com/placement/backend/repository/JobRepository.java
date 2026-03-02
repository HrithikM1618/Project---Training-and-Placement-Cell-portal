package com.placement.backend.repository;
// Repository for job postings

import com.placement.backend.domain.Job;
import com.placement.backend.domain.JobStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {
    List<Job> findByStatus(JobStatus status);

    List<Job> findByCompanyId(Long companyId);

    long countByStatus(JobStatus status);

    List<Job> findByTitleContainingIgnoreCaseOrLocationContainingIgnoreCaseAndStatus(String title, String location,
            JobStatus status);
}
