package com.placement.backend.dto;

import java.util.List;

public class ResumeAtsResponse {
    private int matchScore;
    private List<String> missingKeywords;
    private List<String> improvementSuggestions;
    private String overallFeedback;

    public ResumeAtsResponse() {
    }

    public ResumeAtsResponse(int matchScore, List<String> missingKeywords, List<String> improvementSuggestions,
            String overallFeedback) {
        this.matchScore = matchScore;
        this.missingKeywords = missingKeywords;
        this.improvementSuggestions = improvementSuggestions;
        this.overallFeedback = overallFeedback;
    }

    public int getMatchScore() {
        return matchScore;
    }

    public void setMatchScore(int matchScore) {
        this.matchScore = matchScore;
    }

    public List<String> getMissingKeywords() {
        return missingKeywords;
    }

    public void setMissingKeywords(List<String> missingKeywords) {
        this.missingKeywords = missingKeywords;
    }

    public List<String> getImprovementSuggestions() {
        return improvementSuggestions;
    }

    public void setImprovementSuggestions(List<String> improvementSuggestions) {
        this.improvementSuggestions = improvementSuggestions;
    }

    public String getOverallFeedback() {
        return overallFeedback;
    }

    public void setOverallFeedback(String overallFeedback) {
        this.overallFeedback = overallFeedback;
    }
}
