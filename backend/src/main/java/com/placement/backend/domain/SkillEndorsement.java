package com.placement.backend.domain;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "skill_endorsements", uniqueConstraints = {
        @UniqueConstraint(columnNames = { "endorser_id", "endorsed_student_id", "skill_name" })
})
public class SkillEndorsement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "endorser_id", nullable = false)
    private User endorser; // The alumni giving the endorsement

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "endorsed_student_id", nullable = false)
    private User endorsedStudent; // The student receiving the endorsement

    @Column(name = "skill_name", nullable = false)
    private String skillName;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    public SkillEndorsement() {
    }

    public SkillEndorsement(User endorser, User endorsedStudent, String skillName) {
        this.endorser = endorser;
        this.endorsedStudent = endorsedStudent;
        this.skillName = skillName;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getEndorser() {
        return endorser;
    }

    public void setEndorser(User endorser) {
        this.endorser = endorser;
    }

    public User getEndorsedStudent() {
        return endorsedStudent;
    }

    public void setEndorsedStudent(User endorsedStudent) {
        this.endorsedStudent = endorsedStudent;
    }

    public String getSkillName() {
        return skillName;
    }

    public void setSkillName(String skillName) {
        this.skillName = skillName;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
