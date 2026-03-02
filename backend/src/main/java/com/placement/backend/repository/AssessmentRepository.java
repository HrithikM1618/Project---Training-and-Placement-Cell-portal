package com.placement.backend.repository;

import com.placement.backend.domain.Assessment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.List;

@Repository
public interface AssessmentRepository extends JpaRepository<Assessment, Long> {
    Optional<Assessment> findByJobId(Long jobId);

    List<Assessment> findAllByJobCompanyId(Long companyId);
}
