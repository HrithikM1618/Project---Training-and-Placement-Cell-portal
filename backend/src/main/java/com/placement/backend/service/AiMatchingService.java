package com.placement.backend.service;
// Service for AI-based job matching

import com.placement.backend.domain.Job;
import com.placement.backend.domain.StudentProfile;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

@Service
public class AiMatchingService {

    public Double calculateMatchScore(StudentProfile profile, Job job) {
        return analyzeMatch(profile, job).getScore();
    }

    public com.placement.backend.dto.MatchAnalysisDTO analyzeMatch(StudentProfile profile, Job job) {
        com.placement.backend.dto.MatchAnalysisDTO analysis = new com.placement.backend.dto.MatchAnalysisDTO();
        if (profile == null || job == null || job.getDescription() == null) {
            analysis.setScore(0.0);
            analysis.setStrengths(new java.util.HashSet<>());
            analysis.setGaps(new java.util.HashSet<>());
            analysis.setSuggestions(new java.util.ArrayList<>());
            return analysis;
        }

        String jobDesc = (job.getTitle() + " " + job.getDescription() + " " +
                (job.getRequirements() != null ? job.getRequirements() : "")).toLowerCase();

        String resumeText = "";
        if (profile.getParsedResumeText() != null) {
            resumeText += profile.getParsedResumeText().toLowerCase();
        }
        if (profile.getSkills() != null) {
            resumeText += " " + profile.getSkills().toLowerCase();
        }

        if (resumeText.trim().isEmpty()) {
            analysis.setScore(0.0);
            analysis.setStrengths(new java.util.HashSet<>());
            analysis.setGaps(new java.util.HashSet<>());
            analysis.setSuggestions(new java.util.ArrayList<>());
            return analysis;
        }

        Set<String> jobTokens = new HashSet<>(Arrays.asList(jobDesc.split("\\W+")));
        Set<String> resumeTokens = new HashSet<>(Arrays.asList(resumeText.split("\\W+")));

        Set<String> stopWords = new HashSet<>(Arrays.asList(
                "and", "or", "the", "a", "an", "in", "on", "with", "to", "of", "for", "is", "are", "we", "you", "they",
                "it", "this", "that", "be", "has", "have", "can", "will", "at"));

        jobTokens.removeIf(t -> t.length() < 3 || stopWords.contains(t));
        resumeTokens.removeIf(t -> t.length() < 3 || stopWords.contains(t));

        Set<String> strengths = new java.util.HashSet<>();
        Set<String> gaps = new java.util.HashSet<>();

        for (String token : jobTokens) {
            if (resumeTokens.contains(token)) {
                strengths.add(token);
            } else {
                gaps.add(token);
            }
        }

        double baseScore = jobTokens.isEmpty() ? 0.0 : ((double) strengths.size() / jobTokens.size()) * 100.0;

        // Bonus for explicit skills
        if (profile.getSkills() != null) {
            String[] skillsArr = profile.getSkills().toLowerCase().split(",");
            for (String s : skillsArr) {
                if (jobDesc.contains(s.trim())) {
                    baseScore += 5.0;
                }
            }
        }

        analysis.setScore(Math.min(100.0, Math.round(baseScore * 10.0) / 10.0));
        analysis.setStrengths(strengths);
        analysis.setGaps(gaps.stream().limit(10).collect(java.util.stream.Collectors.toSet()));

        java.util.List<String> suggestions = new java.util.ArrayList<>();
        if (baseScore < 70) {
            suggestions.add("Consider adding more technical keywords found in the job description.");
            suggestions.add("Quantify your achievements with metrics where possible.");
        } else {
            suggestions.add("Your profile strongly matches the technical requirements.");
            suggestions.add("Focus on preparing for role-specific behavioral questions.");
        }
        analysis.setSuggestions(suggestions);

        return analysis;
    }

    public com.placement.backend.dto.ProbabilityDTO predictProbability(StudentProfile profile, Job job) {
        com.placement.backend.dto.ProbabilityDTO prediction = new com.placement.backend.dto.ProbabilityDTO();

        if (profile == null || job == null || job.getDescription() == null) {
            prediction.setProbabilityScore(0.0);
            prediction.setMatchedSkills(new java.util.HashSet<>());
            prediction.setMissingSkills(new java.util.HashSet<>());
            prediction.setSkillRoadmap(java.util.List.of("Complete your profile and add skills."));
            prediction.setCategory("Low Match");
            return prediction;
        }

        com.placement.backend.dto.MatchAnalysisDTO analysis = analyzeMatch(profile, job);

        // Base probability is heavily influenced by the raw match score (but curved)
        double score = analysis.getScore();
        double probability = 0.0;

        if (score > 80) {
            probability = 85.0 + (Math.random() * 10); // 85-95%
        } else if (score > 60) {
            probability = 60.0 + (score - 60) * 1.2;
        } else if (score > 40) {
            probability = 40.0 + (score - 40) * 0.8;
        } else {
            probability = score * 0.5; // low probability
        }

        // Adjust for CGPA if required (mock logic: if job doesn't specify CGPA, assume
        // 7.0 is average baseline)
        if (profile.getCgpa() != null) {
            if (profile.getCgpa() > 8.5)
                probability += 5;
            else if (profile.getCgpa() < 6.5)
                probability -= 10;
        }

        probability = Math.min(99.0, Math.max(1.0, Math.round(probability * 10.0) / 10.0));
        prediction.setProbabilityScore(probability);
        prediction.setMatchedSkills(analysis.getStrengths());

        Set<String> missing = analysis.getGaps().stream().limit(15).collect(java.util.stream.Collectors.toSet());
        prediction.setMissingSkills(missing);

        java.util.List<String> roadmap = new java.util.ArrayList<>();
        if (probability >= 80) {
            prediction.setCategory("High Match");
            roadmap.add("You are a strong candidate! Focus on brushing up interview skills.");
            if (!missing.isEmpty()) {
                roadmap.add("Review basics of: " + String.join(", ", missing.stream().limit(2).toList()));
            }
        } else if (probability >= 50) {
            prediction.setCategory("Moderate Match");
            roadmap.add("You meet many requirements but lack some key skills.");
            roadmap.add(
                    "Action: Build a small project using: " + String.join(", ", missing.stream().limit(3).toList()));
            roadmap.add("Action: Add " + missing.stream().skip(3).findFirst().orElse("relevant keywords")
                    + " to your resume if you know it.");
        } else {
            prediction.setCategory("Low Match");
            roadmap.add("This role requires significantly different skills than your current profile.");
            roadmap.add(
                    "Step 1: Learn foundational concepts of " + String.join(", ", missing.stream().limit(3).toList()));
            roadmap.add("Step 2: Complete certifications in required areas.");
        }

        prediction.setSkillRoadmap(roadmap);

        return prediction;
    }
}
