package com.placement.backend.config;

import com.placement.backend.domain.*;
import com.placement.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

        private final UserRepository userRepository;
        private final ExperiencePostRepository experiencePostRepository;
        private final ReferralOpportunityRepository referralRepository;
        private final MentorshipRequestRepository mentorshipRepository;
        private final JobRepository jobRepository;
        private final ApplicationRepository applicationRepository;
        private final PasswordEncoder passwordEncoder;

        public DataInitializer(UserRepository userRepository,
                        ExperiencePostRepository experiencePostRepository,
                        ReferralOpportunityRepository referralRepository,
                        MentorshipRequestRepository mentorshipRepository,
                        JobRepository jobRepository,
                        ApplicationRepository applicationRepository,
                        PasswordEncoder passwordEncoder) {
                this.userRepository = userRepository;
                this.experiencePostRepository = experiencePostRepository;
                this.referralRepository = referralRepository;
                this.mentorshipRepository = mentorshipRepository;
                this.jobRepository = jobRepository;
                this.applicationRepository = applicationRepository;
                this.passwordEncoder = passwordEncoder;
        }

        @Override
        @Transactional
        public void run(String... args) throws Exception {
                seedUserData();
                seedExperienceData();
                seedMentorshipData();
                seedJobData();
        }

        private void seedUserData() {
                String defaultPassword = passwordEncoder.encode("password123");

                if (userRepository.findByEmail("john.google@demo.com").isEmpty()) {
                        userRepository.save(User.builder()
                                        .email("john.google@demo.com")
                                        .name("John Doe")
                                        .password(defaultPassword)
                                        .role(Role.ALUMNI)
                                        .build());
                }

                if (userRepository.findByEmail("sarah.msft@demo.com").isEmpty()) {
                        userRepository.save(User.builder()
                                        .email("sarah.msft@demo.com")
                                        .name("Sarah Smith")
                                        .password(defaultPassword)
                                        .role(Role.ALUMNI)
                                        .build());
                }

                if (userRepository.findByEmail("alex.student@demo.com").isEmpty()) {
                        userRepository.save(User.builder()
                                        .email("alex.student@demo.com")
                                        .name("Alex Hunter")
                                        .password(defaultPassword)
                                        .role(Role.STUDENT)
                                        .build());
                }

                if (userRepository.findByEmail("hr.google@demo.com").isEmpty()) {
                        userRepository.save(User.builder()
                                        .email("hr.google@demo.com")
                                        .name("Google HR")
                                        .password(defaultPassword)
                                        .role(Role.COMPANY)
                                        .build());
                }
        }

        private void seedExperienceData() {
                if (experiencePostRepository.count() > 0)
                        return;

                User alumni1 = userRepository.findByEmail("john.google@demo.com").orElse(null);
                User alumni2 = userRepository.findByEmail("sarah.msft@demo.com").orElse(null);

                if (alumni1 != null) {
                        experiencePostRepository.save(new ExperiencePost(
                                        alumni1,
                                        "Google",
                                        "Software Engineer L3",
                                        "My interview at Google consisted of 5 rounds: 3 coding, 1 system design, and 1 behavioral (Googlyness). Practice LeetCode Hard!",
                                        "Google, Java, Algorithms"));
                }

                if (alumni2 != null) {
                        experiencePostRepository.save(new ExperiencePost(
                                        alumni2,
                                        "Microsoft",
                                        "Senior Frontend Dev",
                                        "Microsoft's interview process for Azure was very focused on React and System Design for the Web.",
                                        "Microsoft, React, UI/UX"));
                }
        }

        private void seedMentorshipData() {
                if (mentorshipRepository.count() > 0)
                        return;

                User student = userRepository.findByEmail("alex.student@demo.com").orElse(null);
                User alumni1 = userRepository.findByEmail("john.google@demo.com").orElse(null);

                if (student != null && alumni1 != null) {
                        MentorshipRequest ment1 = new MentorshipRequest();
                        ment1.setStudent(student);
                        ment1.setAlumni(alumni1);
                        ment1.setMessage("Hi John, I'm a final year student and would love some tips!");
                        ment1.setStatus(MentorshipRequest.RequestStatus.ACCEPTED);
                        mentorshipRepository.save(ment1);
                }
        }

        private void seedJobData() {
                // Clear existing and re-seed to ensure consistency for the user
                applicationRepository.deleteAll();
                jobRepository.deleteAll();

                User company = userRepository.findByEmail("hr.google@demo.com").orElse(null);
                if (company == null)
                        return;

                jobRepository.save(Job.builder()
                                .title("Software Engineer")
                                .description("Cloud infrastructure and backend systems.")
                                .location("Mountain View")
                                .requirements("Java, Spring Boot, Microservices, Kubernetes, Docker, SQL")
                                .status(JobStatus.OPEN)
                                .company(company)
                                .deadline(java.time.LocalDateTime.now().plusDays(30))
                                .build());

                jobRepository.save(Job.builder()
                                .title("React Frontend Developer")
                                .description("Modern UI development for collaboration tools.")
                                .location("Redmond")
                                .requirements("JavaScript, TypeScript, React, Tailwind CSS, Framer Motion, HTML, CSS")
                                .status(JobStatus.OPEN)
                                .company(company)
                                .deadline(java.time.LocalDateTime.now().plusDays(15))
                                .build());

                jobRepository.save(Job.builder()
                                .title("AI/ML Research Intern")
                                .description("Applying LLMs to enterprise workflows.")
                                .location("San Francisco")
                                .requirements("Python, PyTorch, LLMs, NLP, Data Science, Math")
                                .status(JobStatus.OPEN)
                                .company(company)
                                .deadline(java.time.LocalDateTime.now().plusDays(45))
                                .build());
        }
}
