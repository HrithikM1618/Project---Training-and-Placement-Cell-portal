package com.placement.backend.dto;

import com.placement.backend.domain.ExperiencePost;
import java.time.LocalDateTime;

public class ExperiencePostDTO {
    private Long id;
    private String authorName;
    private String authorRole;
    private String authorCompany;
    private String company;
    private String role;
    private String content;
    private String tags;
    private LocalDateTime createdAt;

    public static ExperiencePostDTO fromEntity(ExperiencePost post) {
        ExperiencePostDTO dto = new ExperiencePostDTO();
        dto.setId(post.getId());
        dto.setAuthorName(post.getAuthor().getName());
        // Simple mock for now, ideally fetched from AlumniProfile or CompanyProfile
        dto.setAuthorRole("Alumni");
        dto.setAuthorCompany("Alumni Network");
        dto.setCompany(post.getCompany());
        dto.setRole(post.getRole());
        dto.setContent(post.getContent());
        dto.setTags(post.getTags());
        dto.setCreatedAt(post.getCreatedAt());
        return dto;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getAuthorName() {
        return authorName;
    }

    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }

    public String getAuthorRole() {
        return authorRole;
    }

    public void setAuthorRole(String authorRole) {
        this.authorRole = authorRole;
    }

    public String getAuthorCompany() {
        return authorCompany;
    }

    public void setAuthorCompany(String authorCompany) {
        this.authorCompany = authorCompany;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getTags() {
        return tags;
    }

    public void setTags(String tags) {
        this.tags = tags;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
