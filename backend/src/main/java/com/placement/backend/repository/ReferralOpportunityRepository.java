package com.placement.backend.repository;

import com.placement.backend.domain.ReferralOpportunity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReferralOpportunityRepository extends JpaRepository<ReferralOpportunity, Long> {
    List<ReferralOpportunity> findByAlumniId(Long alumniId);
}
