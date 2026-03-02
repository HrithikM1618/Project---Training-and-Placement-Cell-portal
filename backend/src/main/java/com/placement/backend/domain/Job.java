package com.placement.backend.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "jobs")
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private String location;

    private BigDecimal salary;

    @Column(columnDefinition = "TEXT")
    private String requirements;

    @Column(nullable = false)
    private LocalDateTime deadline;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private JobStatus status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id", nullable = false)
    @JsonIgnoreProperties({ "hibernateLazyInitializer", "handler", "password", "applications" })
    private User company;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime postedAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public Job() {
    }

    public Job(Long id, String title, String description, String location, BigDecimal salary, String requirements,
            LocalDateTime deadline, JobStatus status, User company, LocalDateTime postedAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.location = location;
        this.salary = salary;
        this.requirements = requirements;
        this.deadline = deadline;
        this.status = status;
        this.company = company;
        this.postedAt = postedAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public BigDecimal getSalary() {
        return salary;
    }

    public void setSalary(BigDecimal salary) {
        this.salary = salary;
    }

    public String getRequirements() {
        return requirements;
    }

    public void setRequirements(String requirements) {
        this.requirements = requirements;
    }

    public LocalDateTime getDeadline() {
        return deadline;
    }

    public void setDeadline(LocalDateTime deadline) {
        this.deadline = deadline;
    }

    public JobStatus getStatus() {
        return status;
    }

    public void setStatus(JobStatus status) {
        this.status = status;
    }

    public User getCompany() {
        return company;
    }

    public void setCompany(User company) {
        this.company = company;
    }

    public String getCompanyName() {
        return company != null ? company.getName() : "Unknown Company";
    }

    public LocalDateTime getPostedAt() {
        return postedAt;
    }

    public void setPostedAt(LocalDateTime postedAt) {
        this.postedAt = postedAt;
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
        Job job = (Job) o;
        return Objects.equals(id, job.id) && Objects.equals(title, job.title)
                && Objects.equals(description, job.description) && Objects.equals(location, job.location)
                && Objects.equals(salary, job.salary) && Objects.equals(requirements, job.requirements)
                && Objects.equals(deadline, job.deadline) && status == job.status
                && Objects.equals(company, job.company) && Objects.equals(postedAt, job.postedAt)
                && Objects.equals(updatedAt, job.updatedAt);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, title, description, location, salary, requirements, deadline, status, company, postedAt,
                updatedAt);
    }

    @Override
    public String toString() {
        return "Job{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", description='" + description + '\'' +
                ", location='" + location + '\'' +
                ", salary=" + salary +
                ", requirements='" + requirements + '\'' +
                ", deadline=" + deadline +
                ", status=" + status +
                ", company=" + company +
                ", postedAt=" + postedAt +
                ", updatedAt=" + updatedAt +
                '}';
    }

    public static JobBuilder builder() {
        return new JobBuilder();
    }

    public static class JobBuilder {
        private Long id;
        private String title;
        private String description;
        private String location;
        private BigDecimal salary;
        private String requirements;
        private LocalDateTime deadline;
        private JobStatus status;
        private User company;
        private LocalDateTime postedAt;
        private LocalDateTime updatedAt;

        JobBuilder() {
        }

        public JobBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public JobBuilder title(String title) {
            this.title = title;
            return this;
        }

        public JobBuilder description(String description) {
            this.description = description;
            return this;
        }

        public JobBuilder location(String location) {
            this.location = location;
            return this;
        }

        public JobBuilder salary(BigDecimal salary) {
            this.salary = salary;
            return this;
        }

        public JobBuilder requirements(String requirements) {
            this.requirements = requirements;
            return this;
        }

        public JobBuilder deadline(LocalDateTime deadline) {
            this.deadline = deadline;
            return this;
        }

        public JobBuilder status(JobStatus status) {
            this.status = status;
            return this;
        }

        public JobBuilder company(User company) {
            this.company = company;
            return this;
        }

        public JobBuilder postedAt(LocalDateTime postedAt) {
            this.postedAt = postedAt;
            return this;
        }

        public JobBuilder updatedAt(LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
            return this;
        }

        public Job build() {
            return new Job(id, title, description, location, salary, requirements, deadline, status, company, postedAt,
                    updatedAt);
        }

        public String toString() {
            return "Job.JobBuilder(id=" + this.id + ", title=" + this.title + ", description=" + this.description
                    + ", location=" + this.location + ", salary=" + this.salary + ", requirements=" + this.requirements
                    + ", deadline=" + this.deadline + ", status=" + this.status + ", company=" + this.company
                    + ", postedAt=" + this.postedAt + ", updatedAt=" + this.updatedAt + ")";
        }
    }
}
