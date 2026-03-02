package com.placement.backend.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "job_applications")
public class JobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "job_id", nullable = false)
    @JsonIgnoreProperties({ "hibernateLazyInitializer", "handler", "applications" })
    private Job job;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    @JsonIgnoreProperties({ "hibernateLazyInitializer", "handler", "password", "applications" })
    private User student;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ApplicationStatus status;

    @Column(name = "ai_match_score")
    private Double aiMatchScore;

    @Column(name = "assessment_score")
    private Double assessmentScore;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime appliedAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public JobApplication() {
    }

    public JobApplication(Long id, Job job, User student, ApplicationStatus status, Double aiMatchScore,
            Double assessmentScore,
            LocalDateTime appliedAt,
            LocalDateTime updatedAt) {
        this.id = id;
        this.job = job;
        this.student = student;
        this.status = status;
        this.aiMatchScore = aiMatchScore;
        this.assessmentScore = assessmentScore;
        this.appliedAt = appliedAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Job getJob() {
        return job;
    }

    public void setJob(Job job) {
        this.job = job;
    }

    public User getStudent() {
        return student;
    }

    public void setStudent(User student) {
        this.student = student;
    }

    public ApplicationStatus getStatus() {
        return status;
    }

    public void setStatus(ApplicationStatus status) {
        this.status = status;
    }

    public Double getAiMatchScore() {
        return aiMatchScore;
    }

    public void setAiMatchScore(Double aiMatchScore) {
        this.aiMatchScore = aiMatchScore;
    }

    public Double getAssessmentScore() {
        return assessmentScore;
    }

    public void setAssessmentScore(Double assessmentScore) {
        this.assessmentScore = assessmentScore;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public void setAppliedAt(LocalDateTime appliedAt) {
        this.appliedAt = appliedAt;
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
        JobApplication that = (JobApplication) o;
        return Objects.equals(id, that.id) && Objects.equals(job, that.job) && Objects.equals(student, that.student)
                && status == that.status && Objects.equals(aiMatchScore, that.aiMatchScore)
                && Objects.equals(assessmentScore, that.assessmentScore)
                && Objects.equals(appliedAt, that.appliedAt)
                && Objects.equals(updatedAt, that.updatedAt);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, job, student, status, aiMatchScore, assessmentScore, appliedAt, updatedAt);
    }

    @Override
    public String toString() {
        return "JobApplication{" +
                "id=" + id +
                ", job=" + job +
                ", student=" + student +
                ", status=" + status +
                ", aiMatchScore=" + aiMatchScore +
                ", assessmentScore=" + assessmentScore +
                ", appliedAt=" + appliedAt +
                ", updatedAt=" + updatedAt +
                '}';
    }

    public static JobApplicationBuilder builder() {
        return new JobApplicationBuilder();
    }

    public static class JobApplicationBuilder {
        private Long id;
        private Job job;
        private User student;
        private ApplicationStatus status;
        private Double aiMatchScore;
        private Double assessmentScore;
        private LocalDateTime appliedAt;
        private LocalDateTime updatedAt;

        JobApplicationBuilder() {
        }

        public JobApplicationBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public JobApplicationBuilder job(Job job) {
            this.job = job;
            return this;
        }

        public JobApplicationBuilder student(User student) {
            this.student = student;
            return this;
        }

        public JobApplicationBuilder status(ApplicationStatus status) {
            this.status = status;
            return this;
        }

        public JobApplicationBuilder aiMatchScore(Double aiMatchScore) {
            this.aiMatchScore = aiMatchScore;
            return this;
        }

        public JobApplicationBuilder assessmentScore(Double assessmentScore) {
            this.assessmentScore = assessmentScore;
            return this;
        }

        public JobApplicationBuilder appliedAt(LocalDateTime appliedAt) {
            this.appliedAt = appliedAt;
            return this;
        }

        public JobApplicationBuilder updatedAt(LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
            return this;
        }

        public JobApplication build() {
            return new JobApplication(id, job, student, status, aiMatchScore, assessmentScore, appliedAt, updatedAt);
        }

        public String toString() {
            return "JobApplication.JobApplicationBuilder(id=" + this.id + ", job=" + this.job + ", student="
                    + this.student + ", status=" + this.status + ", aiMatchScore=" + this.aiMatchScore
                    + ", assessmentScore=" + this.assessmentScore + ", appliedAt="
                    + this.appliedAt + ", updatedAt="
                    + this.updatedAt + ")";
        }
    }
}
