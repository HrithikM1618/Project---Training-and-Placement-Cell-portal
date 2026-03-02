package com.placement.backend.dto;

public class CandidateRankingDTO {
    private Long applicationId;
    private Long studentId;
    private String studentName;
    private String email;
    private Double cgpa;
    private Double aiMatchScore;
    private Double assessmentScore;
    private Integer endorsementCount;
    private Double totalRankedScore;
    private String justification;
    private java.util.List<String> topStrengths;

    public CandidateRankingDTO() {
    }

    public CandidateRankingDTO(Long applicationId, Long studentId, String studentName, String email, Double cgpa,
            Double aiMatchScore, Double assessmentScore, Integer endorsementCount, Double totalRankedScore,
            String justification, java.util.List<String> topStrengths) {
        this.applicationId = applicationId;
        this.studentId = studentId;
        this.studentName = studentName;
        this.email = email;
        this.cgpa = cgpa;
        this.aiMatchScore = aiMatchScore;
        this.assessmentScore = assessmentScore;
        this.endorsementCount = endorsementCount;
        this.totalRankedScore = totalRankedScore;
        this.justification = justification;
        this.topStrengths = topStrengths;
    }

    public Long getApplicationId() {
        return applicationId;
    }

    public void setApplicationId(Long applicationId) {
        this.applicationId = applicationId;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Double getCgpa() {
        return cgpa;
    }

    public void setCgpa(Double cgpa) {
        this.cgpa = cgpa;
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

    public Integer getEndorsementCount() {
        return endorsementCount;
    }

    public void setEndorsementCount(Integer endorsementCount) {
        this.endorsementCount = endorsementCount;
    }

    public Double getTotalRankedScore() {
        return totalRankedScore;
    }

    public void setTotalRankedScore(Double totalRankedScore) {
        this.totalRankedScore = totalRankedScore;
    }

    public String getJustification() {
        return justification;
    }

    public void setJustification(String justification) {
        this.justification = justification;
    }

    public java.util.List<String> getTopStrengths() {
        return topStrengths;
    }

    public void setTopStrengths(java.util.List<String> topStrengths) {
        this.topStrengths = topStrengths;
    }

    public static CandidateRankingDTOBuilder builder() {
        return new CandidateRankingDTOBuilder();
    }

    public static class CandidateRankingDTOBuilder {
        private Long applicationId;
        private Long studentId;
        private String studentName;
        private String email;
        private Double cgpa;
        private Double aiMatchScore;
        private Double assessmentScore;
        private Integer endorsementCount;
        private Double totalRankedScore;
        private String justification;
        private java.util.List<String> topStrengths;

        public CandidateRankingDTOBuilder applicationId(Long applicationId) {
            this.applicationId = applicationId;
            return this;
        }

        public CandidateRankingDTOBuilder studentId(Long studentId) {
            this.studentId = studentId;
            return this;
        }

        public CandidateRankingDTOBuilder studentName(String studentName) {
            this.studentName = studentName;
            return this;
        }

        public CandidateRankingDTOBuilder email(String email) {
            this.email = email;
            return this;
        }

        public CandidateRankingDTOBuilder cgpa(Double cgpa) {
            this.cgpa = cgpa;
            return this;
        }

        public CandidateRankingDTOBuilder aiMatchScore(Double aiMatchScore) {
            this.aiMatchScore = aiMatchScore;
            return this;
        }

        public CandidateRankingDTOBuilder assessmentScore(Double assessmentScore) {
            this.assessmentScore = assessmentScore;
            return this;
        }

        public CandidateRankingDTOBuilder endorsementCount(Integer endorsementCount) {
            this.endorsementCount = endorsementCount;
            return this;
        }

        public CandidateRankingDTOBuilder totalRankedScore(Double totalRankedScore) {
            this.totalRankedScore = totalRankedScore;
            return this;
        }

        public CandidateRankingDTOBuilder justification(String justification) {
            this.justification = justification;
            return this;
        }

        public CandidateRankingDTOBuilder topStrengths(java.util.List<String> topStrengths) {
            this.topStrengths = topStrengths;
            return this;
        }

        public CandidateRankingDTO build() {
            return new CandidateRankingDTO(applicationId, studentId, studentName, email, cgpa, aiMatchScore,
                    assessmentScore, endorsementCount, totalRankedScore, justification, topStrengths);
        }
    }
}
