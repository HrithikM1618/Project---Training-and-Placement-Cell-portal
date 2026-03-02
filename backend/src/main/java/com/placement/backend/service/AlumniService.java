package com.placement.backend.service;

import com.placement.backend.domain.ExperiencePost;
import com.placement.backend.domain.MentorshipRequest;
import com.placement.backend.domain.ReferralOpportunity;
import com.placement.backend.domain.Notification;
import com.placement.backend.domain.Role;
import com.placement.backend.domain.SkillEndorsement;
import com.placement.backend.domain.User;
import com.placement.backend.dto.AlumniRecommendationDTO;
import com.placement.backend.dto.ExperiencePostDTO;
import com.placement.backend.dto.SkillEndorsementDTO;
import com.placement.backend.repository.ExperiencePostRepository;
import com.placement.backend.repository.MentorshipRequestRepository;
import com.placement.backend.repository.ReferralOpportunityRepository;
import com.placement.backend.repository.SkillEndorsementRepository;
import com.placement.backend.repository.UserRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
public class AlumniService {

    private final UserRepository userRepository;
    private final MentorshipRequestRepository mentorshipRequestRepository;
    private final ReferralOpportunityRepository referralOpportunityRepository;
    private final ExperiencePostRepository experiencePostRepository;
    private final SkillEndorsementRepository skillEndorsementRepository;
    private final NotificationService notificationService;

    public AlumniService(UserRepository userRepository, MentorshipRequestRepository mentorshipRequestRepository,
            ReferralOpportunityRepository referralOpportunityRepository,
            ExperiencePostRepository experiencePostRepository,
            SkillEndorsementRepository skillEndorsementRepository,
            NotificationService notificationService) {
        this.userRepository = userRepository;
        this.mentorshipRequestRepository = mentorshipRequestRepository;
        this.referralOpportunityRepository = referralOpportunityRepository;
        this.experiencePostRepository = experiencePostRepository;
        this.skillEndorsementRepository = skillEndorsementRepository;
        this.notificationService = notificationService;
    }

    public List<User> getAllAlumni() {
        return userRepository.findByRole(Role.ALUMNI);
    }

    public List<AlumniRecommendationDTO> getRecommendedMentors(String studentEmail) {
        if (studentEmail == null)
            return new ArrayList<>();
        // Fetch all alumni
        List<User> allAlumni = userRepository.findByRole(Role.ALUMNI);
        List<AlumniRecommendationDTO> recommendations = new ArrayList<>();

        for (User alumni : allAlumni) {
            // Find company profile if exists (since alumni might be registered as company
            // reps or we use company profile for them)
            // Or typically they just have a User entry. In a real app we'd have an
            // AlumniProfile.
            // For now, mock the current company/role or leave it basic
            String company = "Alumni Network";
            String role = "Professional";
            double score = 60.0 + (Math.random() * 30);

            recommendations.add(AlumniRecommendationDTO.fromUser(
                    alumni, company, role, score, "Active in the alumni community"));
        }

        recommendations.sort((a, b) -> b.getMatchScore().compareTo(a.getMatchScore()));
        return recommendations;
    }

    public ReferralOpportunity postReferral(ReferralOpportunity referralOpportunity, String email) {
        Objects.requireNonNull(referralOpportunity);
        User alumni = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Alumni not found"));

        if (alumni.getRole() != Role.ALUMNI) {
            throw new AccessDeniedException("Only alumni can post referrals");
        }

        referralOpportunity.setAlumni(alumni);
        return referralOpportunityRepository.save(referralOpportunity);
    }

    public List<ReferralOpportunity> getAllReferrals() {
        return referralOpportunityRepository.findAll();
    }

    public List<ReferralOpportunity> getMyReferrals(String email) {
        User alumni = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Alumni not found"));
        Long alumniId = Objects.requireNonNull(alumni.getId());
        return referralOpportunityRepository.findByAlumniId(alumniId);
    }

    public MentorshipRequest requestMentorship(Long alumniId, String message, String studentEmail) {
        Objects.requireNonNull(alumniId);
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new UsernameNotFoundException("Student not found"));

        User alumni = userRepository.findById(alumniId)
                .orElseThrow(() -> new RuntimeException("Alumni not found"));

        if (alumni.getRole() != Role.ALUMNI) {
            throw new IllegalArgumentException("Requested user is not an alumni");
        }

        // Check if a request already exists
        if (mentorshipRequestRepository.findByStudentAndAlumni(student, alumni).isPresent()) {
            throw new RuntimeException("Mentorship request already exists");
        }

        MentorshipRequest request = new MentorshipRequest();
        request.setAlumni(alumni);
        request.setStudent(student);
        request.setMessage(message);
        request.setStatus(MentorshipRequest.RequestStatus.PENDING);
        return mentorshipRequestRepository.save(request);
    }

    public List<MentorshipRequest> getMentorshipRequestsForAlumni(String alumniEmail) {
        User alumni = userRepository.findByEmail(alumniEmail)
                .orElseThrow(() -> new UsernameNotFoundException("Alumni not found"));
        Long alumniId = Objects.requireNonNull(alumni.getId());
        return mentorshipRequestRepository.findByAlumniIdOrderByCreatedAtDesc(alumniId);
    }

    public List<MentorshipRequest> getMentorshipRequestsForStudent(String studentEmail) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new UsernameNotFoundException("Student not found"));
        return mentorshipRequestRepository.findByStudentIdOrderByCreatedAtDesc(student.getId());
    }

    public MentorshipRequest updateMentorshipStatus(Long requestId, MentorshipRequest.RequestStatus status,
            String alumniEmail) {
        Objects.requireNonNull(requestId);
        Objects.requireNonNull(status);
        User alumni = userRepository.findByEmail(alumniEmail)
                .orElseThrow(() -> new UsernameNotFoundException("Alumni not found"));

        MentorshipRequest request = mentorshipRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Mentorship request not found"));

        if (!request.getAlumni().getId().equals(alumni.getId())) {
            throw new AccessDeniedException("You can only update your own mentorship requests");
        }

        request.setStatus(status);
        return mentorshipRequestRepository.save(request);
    }

    // --- Feature 3: Experience Posts ---

    public ExperiencePostDTO createExperiencePost(ExperiencePost post, String alumniEmail) {
        User alumni = userRepository.findByEmail(alumniEmail)
                .orElseThrow(() -> new UsernameNotFoundException("Alumni not found"));

        if (alumni.getRole() != Role.ALUMNI) {
            throw new AccessDeniedException("Only alumni can post experiences");
        }

        post.setAuthor(alumni);
        ExperiencePost savedPost = experiencePostRepository.save(post);
        return ExperiencePostDTO.fromEntity(savedPost);
    }

    public List<ExperiencePostDTO> getAllExperiencePosts() {
        return experiencePostRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(ExperiencePostDTO::fromEntity)
                .collect(Collectors.toList());
    }

    // --- Feature 3: Skill Endorsements ---

    @Transactional
    public SkillEndorsementDTO endorseStudentSkill(Long studentId, String skillName, String alumniEmail) {
        User alumni = userRepository.findByEmail(alumniEmail)
                .orElseThrow(() -> new UsernameNotFoundException("Alumni not found"));

        if (alumni.getRole() != Role.ALUMNI) {
            throw new AccessDeniedException("Only alumni can endorse skills");
        }

        Objects.requireNonNull(studentId, "Student ID must not be null");
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        if (student.getRole() != Role.STUDENT) {
            throw new IllegalArgumentException("Can only endorse students");
        }

        if (skillEndorsementRepository.existsByEndorserIdAndEndorsedStudentIdAndSkillName(alumni.getId(),
                student.getId(), skillName)) {
            throw new RuntimeException("You have already endorsed this student for this skill");
        }

        SkillEndorsement endorsement = new SkillEndorsement(alumni, student, skillName);
        SkillEndorsement savedEndorsement = skillEndorsementRepository.save(endorsement);

        // Notify student
        String msg = String.format("%s endorsed you for your '%s' skill", alumni.getName(), skillName);
        notificationService.sendToUser(student.getId(), msg, Notification.NotificationType.ENDORSEMENT);

        return SkillEndorsementDTO.fromEntity(savedEndorsement);
    }

    public List<SkillEndorsementDTO> getStudentEndorsements(Long studentId) {
        return skillEndorsementRepository.findByEndorsedStudentId(studentId)
                .stream()
                .map(SkillEndorsementDTO::fromEntity)
                .collect(Collectors.toList());
    }
}
