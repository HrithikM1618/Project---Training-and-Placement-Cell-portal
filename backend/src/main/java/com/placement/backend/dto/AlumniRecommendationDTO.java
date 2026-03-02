package com.placement.backend.dto;

import com.placement.backend.domain.User;

public class AlumniRecommendationDTO {
    private Long id;
    private String name;
    private String email;
    private String currentCompany;
    private String currentRole;
    private Double matchScore; // Indicates how relevant this mentor is
    private String matchReason; // E.g. "Works at your Dream Company"

    public AlumniRecommendationDTO() {
    }

    public AlumniRecommendationDTO(Long id, String name, String email, String currentCompany, String currentRole,
            Double matchScore, String matchReason) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.currentCompany = currentCompany;
        this.currentRole = currentRole;
        this.matchScore = matchScore;
        this.matchReason = matchReason;
    }

    public static AlumniRecommendationDTO fromUser(User user, String currentCompany, String currentRole,
            Double matchScore, String matchReason) {
        return new AlumniRecommendationDTO(user.getId(), user.getName(), user.getEmail(), currentCompany, currentRole,
                matchScore, matchReason);
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCurrentCompany() {
        return currentCompany;
    }

    public void setCurrentCompany(String currentCompany) {
        this.currentCompany = currentCompany;
    }

    public String getCurrentRole() {
        return currentRole;
    }

    public void setCurrentRole(String currentRole) {
        this.currentRole = currentRole;
    }

    public Double getMatchScore() {
        return matchScore;
    }

    public void setMatchScore(Double matchScore) {
        this.matchScore = matchScore;
    }

    public String getMatchReason() {
        return matchReason;
    }

    public void setMatchReason(String matchReason) {
        this.matchReason = matchReason;
    }
}
