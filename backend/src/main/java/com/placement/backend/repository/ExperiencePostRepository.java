package com.placement.backend.repository;

import com.placement.backend.domain.ExperiencePost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExperiencePostRepository extends JpaRepository<ExperiencePost, Long> {
    List<ExperiencePost> findAllByOrderByCreatedAtDesc();

    List<ExperiencePost> findByCompanyContainingIgnoreCaseOrderByCreatedAtDesc(String company);

    List<ExperiencePost> findByRoleContainingIgnoreCaseOrderByCreatedAtDesc(String role);
}
