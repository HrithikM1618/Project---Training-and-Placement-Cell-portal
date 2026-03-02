package com.placement.backend.dto;
// DTO for AI matching analysis results

import java.util.List;
import java.util.Set;

public class MatchAnalysisDTO {
    private Double score;
    private Set<String> strengths;
    private Set<String> gaps;
    private List<String> suggestions;

    public MatchAnalysisDTO() {
    }

    public Double getScore() {
        return score;
    }

    public void setScore(Double score) {
        this.score = score;
    }

    public Set<String> getStrengths() {
        return strengths;
    }

    public void setStrengths(Set<String> strengths) {
        this.strengths = strengths;
    }

    public Set<String> getGaps() {
        return gaps;
    }

    public void setGaps(Set<String> gaps) {
        this.gaps = gaps;
    }

    public List<String> getSuggestions() {
        return suggestions;
    }

    public void setSuggestions(List<String> suggestions) {
        this.suggestions = suggestions;
    }
}
