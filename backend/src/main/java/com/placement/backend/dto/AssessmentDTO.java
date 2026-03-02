package com.placement.backend.dto;

import java.util.List;

public class AssessmentDTO {
    private Long id;
    private String title;
    private String description;
    private Integer durationMinutes;
    private Long jobId;
    private List<QuestionDTO> questions;

    public AssessmentDTO() {
    }

    public AssessmentDTO(Long id, String title, String description, Integer durationMinutes, Long jobId,
            List<QuestionDTO> questions) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.durationMinutes = durationMinutes;
        this.jobId = jobId;
        this.questions = questions;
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

    public Integer getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(Integer durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public Long getJobId() {
        return jobId;
    }

    public void setJobId(Long jobId) {
        this.jobId = jobId;
    }

    public List<QuestionDTO> getQuestions() {
        return questions;
    }

    public void setQuestions(List<QuestionDTO> questions) {
        this.questions = questions;
    }
}
