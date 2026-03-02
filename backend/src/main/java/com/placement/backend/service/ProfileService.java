package com.placement.backend.service;

import com.placement.backend.domain.CompanyProfile;
import com.placement.backend.domain.Role;
import com.placement.backend.domain.StudentProfile;
import com.placement.backend.domain.User;
import com.placement.backend.repository.CompanyProfileRepository;
import com.placement.backend.repository.StudentProfileRepository;
import com.placement.backend.repository.UserRepository;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {

        private final StudentProfileRepository studentProfileRepository;
        private final CompanyProfileRepository companyProfileRepository;
        private final UserRepository userRepository;

        public ProfileService(StudentProfileRepository studentProfileRepository,
                        CompanyProfileRepository companyProfileRepository,
                        UserRepository userRepository) {
                this.studentProfileRepository = studentProfileRepository;
                this.companyProfileRepository = companyProfileRepository;
                this.userRepository = userRepository;
        }

        public StudentProfile updateStudentProfile(StudentProfile profile, String email) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

                if (user.getRole() != Role.STUDENT) {
                        throw new RuntimeException("Only students can have a student profile");
                }

                StudentProfile existingProfile = studentProfileRepository.findByUserId(user.getId())
                                .orElse(StudentProfile.builder().user(user).build());

                existingProfile.setResumeUrl(profile.getResumeUrl());
                if (profile.getParsedResumeText() != null) {
                        existingProfile.setParsedResumeText(profile.getParsedResumeText());
                }
                existingProfile.setSkills(profile.getSkills());
                existingProfile.setEducation(profile.getEducation());
                existingProfile.setExperience(profile.getExperience());
                existingProfile.setCgpa(profile.getCgpa());

                return studentProfileRepository.save(existingProfile);
        }

        public CompanyProfile updateCompanyProfile(CompanyProfile profile, String email) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

                if (user.getRole() != Role.COMPANY) {
                        throw new RuntimeException("Only companies can have a company profile");
                }

                CompanyProfile existingProfile = companyProfileRepository.findByUserId(user.getId())
                                .orElse(CompanyProfile.builder().user(user).build());

                existingProfile.setIndustry(profile.getIndustry());
                existingProfile.setWebsiteLink(profile.getWebsiteLink());
                existingProfile.setCompanyDescription(profile.getCompanyDescription());
                existingProfile.setLogoUrl(profile.getLogoUrl());

                return companyProfileRepository.save(existingProfile);
        }

        public StudentProfile getStudentProfile(String email) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
                return studentProfileRepository.findByUserId(user.getId())
                                .orElseThrow(() -> new RuntimeException("Profile not found"));
        }

        public CompanyProfile getCompanyProfile(String email) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
                return companyProfileRepository.findByUserId(user.getId())
                                .orElseThrow(() -> new RuntimeException("Profile not found"));
        }
}
