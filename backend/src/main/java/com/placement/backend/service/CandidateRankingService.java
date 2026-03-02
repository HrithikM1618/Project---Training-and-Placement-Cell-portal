package com.placement.backend.service;
// Service for ranking candidates using AI matching

import com.placement.backend.domain.JobApplication;
import com.placement.backend.domain.StudentProfile;
import com.placement.backend.dto.CandidateRankingDTO;
import com.placement.backend.dto.MatchAnalysisDTO;
import com.placement.backend.repository.ApplicationRepository;
import com.placement.backend.repository.SkillEndorsementRepository;
import com.placement.backend.repository.StudentProfileRepository;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CandidateRankingService {

    private final ApplicationRepository applicationRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final SkillEndorsementRepository skillEndorsementRepository;
    private final AiMatchingService aiMatchingService;

    public CandidateRankingService(ApplicationRepository applicationRepository,
            StudentProfileRepository studentProfileRepository,
            SkillEndorsementRepository skillEndorsementRepository,
            AiMatchingService aiMatchingService) {
        this.applicationRepository = applicationRepository;
        this.studentProfileRepository = studentProfileRepository;
        this.skillEndorsementRepository = skillEndorsementRepository;
        this.aiMatchingService = aiMatchingService;
    }

    public List<CandidateRankingDTO> rankCandidatesForJob(Long jobId) {
        List<JobApplication> applications = applicationRepository.findByJobId(jobId);

        return applications.stream()
                .map(this::mapToRankedDto)
                .sorted(Comparator.comparing(CandidateRankingDTO::getTotalRankedScore).reversed())
                .collect(Collectors.toList());
    }

    private CandidateRankingDTO mapToRankedDto(JobApplication app) {
        StudentProfile profile = studentProfileRepository.findByUserId(app.getStudent().getId()).orElse(null);
        int endorsements = skillEndorsementRepository.findByEndorsedStudentId(app.getStudent().getId()).size();

        // Ensure AI Match Score exists or calculate it
        Double aiMatch = app.getAiMatchScore();
        MatchAnalysisDTO analysis = null;
        if (aiMatch == null && profile != null) {
            analysis = aiMatchingService.analyzeMatch(profile, app.getJob());
            aiMatch = analysis.getScore();
            app.setAiMatchScore(aiMatch);
            applicationRepository.save(app);
        } else if (profile != null) {
            analysis = aiMatchingService.analyzeMatch(profile, app.getJob());
        }

        Double assessment = app.getAssessmentScore() != null ? app.getAssessmentScore() : 0.0;
        Double cgpa = (profile != null && profile.getCgpa() != null) ? profile.getCgpa() : 0.0;

        if (aiMatch == null)
            aiMatch = 0.0;

        // Weighted Score Calculation
        // AI Match (45%), Assessment (25%), CGPA (20%), Endorsements (10%)
        double normalizedCgpa = (cgpa / 10.0) * 100.0;
        double endorsementScore = Math.min(endorsements, 5) * 20.0; // 5 endorsements = 100 points in this category

        double totalScore = (aiMatch * 0.45) + (assessment * 0.25) + (normalizedCgpa * 0.20)
                + (endorsementScore * 0.10);
        totalScore = Math.round(totalScore * 10.0) / 10.0;

        // Generate Justification
        StringBuilder justification = new StringBuilder();
        if (totalScore >= 80)
            justification.append("Top-tier candidate. ");
        else if (totalScore >= 60)
            justification.append("Strong potential match. ");

        if (aiMatch > 80)
            justification.append("Resume highly matches job requirements. ");
        if (assessment > 85)
            justification.append("Excellent assessment performance. ");
        if (cgpa > 8.5)
            justification.append("Outstanding academic record. ");
        if (endorsements >= 3)
            justification.append("Multi-endorsed by alumni network. ");

        return CandidateRankingDTO.builder()
                .applicationId(app.getId())
                .studentId(app.getStudent().getId())
                .studentName(app.getStudent().getName())
                .email(app.getStudent().getEmail())
                .cgpa(cgpa)
                .aiMatchScore(aiMatch)
                .assessmentScore(assessment)
                .endorsementCount(endorsements)
                .totalRankedScore(totalScore)
                .justification(justification.toString().trim())
                .topStrengths(analysis != null ? new ArrayList<>(analysis.getStrengths()) : new ArrayList<>())
                .build();
    }
}
