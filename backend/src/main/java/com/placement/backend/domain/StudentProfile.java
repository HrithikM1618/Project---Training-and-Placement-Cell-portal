package com.placement.backend.domain;
// Domain entity for student profiles

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "student_profiles")
public class StudentProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    private String resumeUrl;

    @Column(columnDefinition = "TEXT")
    private String parsedResumeText;

    @Column(columnDefinition = "TEXT")
    private String skills; // Stored as CSV or JSON

    private String education; // Degree, University

    private String experience; // Years of experience or text

    private Double cgpa;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public StudentProfile() {
    }

    public StudentProfile(Long id, User user, String resumeUrl, String parsedResumeText, String skills,
            String education, String experience,
            Double cgpa, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.user = user;
        this.resumeUrl = resumeUrl;
        this.parsedResumeText = parsedResumeText;
        this.skills = skills;
        this.education = education;
        this.experience = experience;
        this.cgpa = cgpa;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getResumeUrl() {
        return resumeUrl;
    }

    public void setResumeUrl(String resumeUrl) {
        this.resumeUrl = resumeUrl;
    }

    public String getParsedResumeText() {
        return parsedResumeText;
    }

    public void setParsedResumeText(String parsedResumeText) {
        this.parsedResumeText = parsedResumeText;
    }

    public String getSkills() {
        return skills;
    }

    public void setSkills(String skills) {
        this.skills = skills;
    }

    public String getEducation() {
        return education;
    }

    public void setEducation(String education) {
        this.education = education;
    }

    public String getExperience() {
        return experience;
    }

    public void setExperience(String experience) {
        this.experience = experience;
    }

    public Double getCgpa() {
        return cgpa;
    }

    public void setCgpa(Double cgpa) {
        this.cgpa = cgpa;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o)
            return true;
        if (o == null || getClass() != o.getClass())
            return false;
        StudentProfile that = (StudentProfile) o;
        return Objects.equals(id, that.id) && Objects.equals(user, that.user)
                && Objects.equals(resumeUrl, that.resumeUrl) && Objects.equals(parsedResumeText, that.parsedResumeText)
                && Objects.equals(skills, that.skills)
                && Objects.equals(education, that.education) && Objects.equals(experience, that.experience)
                && Objects.equals(cgpa, that.cgpa) && Objects.equals(createdAt, that.createdAt)
                && Objects.equals(updatedAt, that.updatedAt);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, user, resumeUrl, parsedResumeText, skills, education, experience, cgpa, createdAt,
                updatedAt);
    }

    @Override
    public String toString() {
        return "StudentProfile{" +
                "id=" + id +
                ", user=" + user +
                ", resumeUrl='" + resumeUrl + '\'' +
                ", parsedResumeText='" + parsedResumeText + '\'' +
                ", skills='" + skills + '\'' +
                ", education='" + education + '\'' +
                ", experience='" + experience + '\'' +
                ", cgpa=" + cgpa +
                ", createdAt=" + createdAt +
                ", updatedAt=" + updatedAt +
                '}';
    }

    public static StudentProfileBuilder builder() {
        return new StudentProfileBuilder();
    }

    public static class StudentProfileBuilder {
        private Long id;
        private User user;
        private String resumeUrl;
        private String parsedResumeText;
        private String skills;
        private String education;
        private String experience;
        private Double cgpa;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        StudentProfileBuilder() {
        }

        public StudentProfileBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public StudentProfileBuilder user(User user) {
            this.user = user;
            return this;
        }

        public StudentProfileBuilder resumeUrl(String resumeUrl) {
            this.resumeUrl = resumeUrl;
            return this;
        }

        public StudentProfileBuilder parsedResumeText(String parsedResumeText) {
            this.parsedResumeText = parsedResumeText;
            return this;
        }

        public StudentProfileBuilder skills(String skills) {
            this.skills = skills;
            return this;
        }

        public StudentProfileBuilder education(String education) {
            this.education = education;
            return this;
        }

        public StudentProfileBuilder experience(String experience) {
            this.experience = experience;
            return this;
        }

        public StudentProfileBuilder cgpa(Double cgpa) {
            this.cgpa = cgpa;
            return this;
        }

        public StudentProfileBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public StudentProfileBuilder updatedAt(LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
            return this;
        }

        public StudentProfile build() {
            return new StudentProfile(id, user, resumeUrl, parsedResumeText, skills, education, experience, cgpa,
                    createdAt, updatedAt);
        }

        public String toString() {
            return "StudentProfile.StudentProfileBuilder(id=" + this.id + ", user=" + this.user + ", resumeUrl="
                    + this.resumeUrl + ", parsedResumeText=" + this.parsedResumeText + ", skills=" + this.skills
                    + ", education=" + this.education + ", experience="
                    + this.experience + ", cgpa=" + this.cgpa + ", createdAt=" + this.createdAt + ", updatedAt="
                    + this.updatedAt + ")";
        }
    }
}
