package com.placement.backend.repository;
// Repository for skill endorsements between students

import com.placement.backend.domain.SkillEndorsement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SkillEndorsementRepository extends JpaRepository<SkillEndorsement, Long> {
    List<SkillEndorsement> findByEndorsedStudentId(Long studentId);

    boolean existsByEndorserIdAndEndorsedStudentIdAndSkillName(Long endorserId, Long studentId, String skillName);
}
