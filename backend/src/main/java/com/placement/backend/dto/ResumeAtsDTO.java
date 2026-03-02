package com.placement.backend.dto;

import java.util.List;

public class ResumeAtsDTO {
    private int atsScore;
    private List<String> matchingKeywords;
    private List<String> missingKeywords;
    private String recommendations;

    public ResumeAtsDTO() {
    }

    public ResumeAtsDTO(int atsScore, List<String> matchingKeywords, List<String> missingKeywords,
            String recommendations) {
        this.atsScore = atsScore;
        this.matchingKeywords = matchingKeywords;
        this.missingKeywords = missingKeywords;
        this.recommendations = recommendations;
    }

    public int getAtsScore() {
        return atsScore;
    }

    public void setAtsScore(int atsScore) {
        this.atsScore = atsScore;
    }

    public List<String> getMatchingKeywords() {
        return matchingKeywords;
    }

    public void setMatchingKeywords(List<String> matchingKeywords) {
        this.matchingKeywords = matchingKeywords;
    }

    public List<String> getMissingKeywords() {
        return missingKeywords;
    }

    public void setMissingKeywords(List<String> missingKeywords) {
        this.missingKeywords = missingKeywords;
    }

    public String getRecommendations() {
        return recommendations;
    }

    public void setRecommendations(String recommendations) {
        this.recommendations = recommendations;
    }
}
