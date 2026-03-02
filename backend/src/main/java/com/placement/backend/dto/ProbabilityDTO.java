package com.placement.backend.dto;

import java.util.List;
import java.util.Set;

public class ProbabilityDTO {
    private Double probabilityScore;
    private Set<String> matchedSkills;
    private Set<String> missingSkills;
    private List<String> skillRoadmap;
    private String category; // e.g. "High Match", "Moderate Match", "Low Match"

    public ProbabilityDTO() {
    }

    public ProbabilityDTO(Double probabilityScore, Set<String> matchedSkills, Set<String> missingSkills,
            List<String> skillRoadmap, String category) {
        this.probabilityScore = probabilityScore;
        this.matchedSkills = matchedSkills;
        this.missingSkills = missingSkills;
        this.skillRoadmap = skillRoadmap;
        this.category = category;
    }

    public Double getProbabilityScore() {
        return probabilityScore;
    }

    public void setProbabilityScore(Double probabilityScore) {
        this.probabilityScore = probabilityScore;
    }

    public Set<String> getMatchedSkills() {
        return matchedSkills;
    }

    public void setMatchedSkills(Set<String> matchedSkills) {
        this.matchedSkills = matchedSkills;
    }

    public Set<String> getMissingSkills() {
        return missingSkills;
    }

    public void setMissingSkills(Set<String> missingSkills) {
        this.missingSkills = missingSkills;
    }

    public List<String> getSkillRoadmap() {
        return skillRoadmap;
    }

    public void setSkillRoadmap(List<String> skillRoadmap) {
        this.skillRoadmap = skillRoadmap;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }
}
