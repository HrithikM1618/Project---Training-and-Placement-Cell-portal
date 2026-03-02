package com.placement.backend.service;

import com.placement.backend.domain.*;
import com.placement.backend.repository.*;
import com.placement.backend.dto.AssessmentDTO;
import com.placement.backend.dto.QuestionDTO;
import org.springframework.stereotype.Service;

import java.util.Objects;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AssessmentService {

    private final AssessmentRepository assessmentRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    public AssessmentService(AssessmentRepository assessmentRepository, JobRepository jobRepository,
            ApplicationRepository applicationRepository) {
        this.assessmentRepository = assessmentRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    @Transactional
    public Assessment createAssessment(AssessmentDTO dto) {
        Long jobId = Objects.requireNonNull(dto.getJobId());
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        Assessment assessment = Assessment.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .durationMinutes(dto.getDurationMinutes())
                .job(job)
                .build();

        if (dto.getQuestions() != null) {
            for (QuestionDTO qDto : dto.getQuestions()) {
                Question question = Question.builder()
                        .text(qDto.getText())
                        .optionA(qDto.getOptionA())
                        .optionB(qDto.getOptionB())
                        .optionC(qDto.getOptionC())
                        .optionD(qDto.getOptionD())
                        .correctOption(qDto.getCorrectOption()) // Provided by company, hidden from student fetches
                        .build();
                assessment.addQuestion(question);
            }
        }
        Objects.requireNonNull(assessment);
        return assessmentRepository.save(assessment);
    }

    public AssessmentDTO getAssessmentByJobId(Long jobId) {
        Objects.requireNonNull(jobId);
        Assessment assessment = assessmentRepository.findByJobId(jobId)
                .orElseThrow(() -> new RuntimeException("Assessment not found for this job"));

        List<QuestionDTO> questionDTOs = assessment.getQuestions().stream()
                .map(q -> new QuestionDTO(
                        q.getId(),
                        q.getText(),
                        q.getOptionA(),
                        q.getOptionB(),
                        q.getOptionC(),
                        q.getOptionD(),
                        null // omit correctOption explicitly just strictly to be safe
                ))
                .collect(Collectors.toList());

        return new AssessmentDTO(
                assessment.getId(),
                assessment.getTitle(),
                assessment.getDescription(),
                assessment.getDurationMinutes(),
                assessment.getJob().getId(),
                questionDTOs);
    }

    @Transactional
    public Double submitAssessment(Long applicationId, Map<Long, String> answers) {
        Objects.requireNonNull(applicationId);
        Objects.requireNonNull(answers);
        JobApplication application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        Assessment assessment = assessmentRepository.findByJobId(application.getJob().getId())
                .orElseThrow(() -> new RuntimeException("Assessment not found"));

        int correctCount = 0;
        int totalQuestions = assessment.getQuestions().size();

        if (totalQuestions == 0)
            return 0.0;

        for (Question question : assessment.getQuestions()) {
            String studentAnswer = answers.get(question.getId());
            if (studentAnswer != null && studentAnswer.equalsIgnoreCase(question.getCorrectOption())) {
                correctCount++;
            }
        }

        Double score = ((double) correctCount / totalQuestions) * 100.0;

        // Round to 1 decimal place
        score = Math.round(score * 10.0) / 10.0;

        application.setAssessmentScore(score);
        applicationRepository.save(application);

        return score;
    }
}
