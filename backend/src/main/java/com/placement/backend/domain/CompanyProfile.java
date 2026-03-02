package com.placement.backend.domain;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "company_profiles")
public class CompanyProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    private String industry;

    private String websiteLink;

    @Column(columnDefinition = "TEXT")
    private String companyDescription;

    private String logoUrl;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public CompanyProfile() {
    }

    public CompanyProfile(Long id, User user, String industry, String websiteLink, String companyDescription,
            String logoUrl, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.user = user;
        this.industry = industry;
        this.websiteLink = websiteLink;
        this.companyDescription = companyDescription;
        this.logoUrl = logoUrl;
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

    public String getIndustry() {
        return industry;
    }

    public void setIndustry(String industry) {
        this.industry = industry;
    }

    public String getWebsiteLink() {
        return websiteLink;
    }

    public void setWebsiteLink(String websiteLink) {
        this.websiteLink = websiteLink;
    }

    public String getCompanyDescription() {
        return companyDescription;
    }

    public void setCompanyDescription(String companyDescription) {
        this.companyDescription = companyDescription;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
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
        CompanyProfile that = (CompanyProfile) o;
        return Objects.equals(id, that.id) && Objects.equals(user, that.user) && Objects.equals(industry, that.industry)
                && Objects.equals(websiteLink, that.websiteLink)
                && Objects.equals(companyDescription, that.companyDescription) && Objects.equals(logoUrl, that.logoUrl)
                && Objects.equals(createdAt, that.createdAt) && Objects.equals(updatedAt, that.updatedAt);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, user, industry, websiteLink, companyDescription, logoUrl, createdAt, updatedAt);
    }

    @Override
    public String toString() {
        return "CompanyProfile{" +
                "id=" + id +
                ", user=" + user +
                ", industry='" + industry + '\'' +
                ", websiteLink='" + websiteLink + '\'' +
                ", companyDescription='" + companyDescription + '\'' +
                ", logoUrl='" + logoUrl + '\'' +
                ", createdAt=" + createdAt +
                ", updatedAt=" + updatedAt +
                '}';
    }

    public static CompanyProfileBuilder builder() {
        return new CompanyProfileBuilder();
    }

    public static class CompanyProfileBuilder {
        private Long id;
        private User user;
        private String industry;
        private String websiteLink;
        private String companyDescription;
        private String logoUrl;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        CompanyProfileBuilder() {
        }

        public CompanyProfileBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public CompanyProfileBuilder user(User user) {
            this.user = user;
            return this;
        }

        public CompanyProfileBuilder industry(String industry) {
            this.industry = industry;
            return this;
        }

        public CompanyProfileBuilder websiteLink(String websiteLink) {
            this.websiteLink = websiteLink;
            return this;
        }

        public CompanyProfileBuilder companyDescription(String companyDescription) {
            this.companyDescription = companyDescription;
            return this;
        }

        public CompanyProfileBuilder logoUrl(String logoUrl) {
            this.logoUrl = logoUrl;
            return this;
        }

        public CompanyProfileBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public CompanyProfileBuilder updatedAt(LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
            return this;
        }

        public CompanyProfile build() {
            return new CompanyProfile(id, user, industry, websiteLink, companyDescription, logoUrl, createdAt,
                    updatedAt);
        }

        public String toString() {
            return "CompanyProfile.CompanyProfileBuilder(id=" + this.id + ", user=" + this.user + ", industry="
                    + this.industry + ", websiteLink=" + this.websiteLink + ", companyDescription="
                    + this.companyDescription + ", logoUrl=" + this.logoUrl + ", createdAt=" + this.createdAt
                    + ", updatedAt=" + this.updatedAt + ")";
        }
    }
}
