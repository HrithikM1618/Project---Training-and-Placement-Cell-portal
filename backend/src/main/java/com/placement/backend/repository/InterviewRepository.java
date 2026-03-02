package com.placement.backend.repository;

import com.placement.backend.domain.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {

    @Query("SELECT i FROM Interview i WHERE i.application.student.id = :studentId ORDER BY i.scheduledAt ASC")
    List<Interview> findByStudentId(Long studentId);

    @Query("SELECT i FROM Interview i WHERE i.application.job.company.id = :companyId ORDER BY i.scheduledAt ASC")
    List<Interview> findByCompanyId(Long companyId);

    @Query("SELECT i FROM Interview i WHERE i.application.id = :applicationId")
    List<Interview> findByApplicationId(Long applicationId);
}
