package com.placement.backend.repository;

import com.placement.backend.domain.MentorshipRequest;
import com.placement.backend.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MentorshipRequestRepository extends JpaRepository<MentorshipRequest, Long> {

    List<MentorshipRequest> findByAlumniIdOrderByCreatedAtDesc(Long alumniId);

    List<MentorshipRequest> findByStudentIdOrderByCreatedAtDesc(Long studentId);

    Optional<MentorshipRequest> findByStudentAndAlumni(User student, User alumni);

    boolean existsByStudentAndAlumniAndStatus(User student, User alumni, MentorshipRequest.RequestStatus status);
}
