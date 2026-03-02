package com.placement.backend.service;

import com.placement.backend.domain.Job;
import com.placement.backend.domain.StudentProfile;
import com.placement.backend.dto.ResumeAtsDTO;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AtsGraderService {

    // Common stop words to ignore when extracting keywords
    private static final Set<String> STOP_WORDS = Set.of(
            "and", "to", "the", "in", "of", "a", "with", "for", "as", "is", "or", "on", "are", "be", "an", "at", "by",
            "this",
            "we", "you", "that", "it", "from", "will", "have", "not", "your", "can", "our", "all", "so", "if", "but",
            "about",
            "required", "preferred", "experience", "years", "knowledge", "skills", "ability", "working", "strong",
            "understanding",
            "good", "excellent", "must", "plus", "like", "using", "work", "team", "development", "software", "design",
            "building");

    public ResumeAtsDTO calculateAtsScore(StudentProfile profile, Job job) {
        // Extract unified text from student profile
        String studentText = (profile.getSkills() != null ? profile.getSkills() : "") + " " +
                (profile.getParsedResumeText() != null ? profile.getParsedResumeText() : "") + " " +
                (profile.getExperience() != null ? profile.getExperience() : "");

        studentText = studentText.toLowerCase();

        // Extract text from job
        String jobText = (job.getRequirements() != null ? job.getRequirements() : "") + " " +
                (job.getDescription() != null ? job.getDescription() : "");

        jobText = jobText.toLowerCase();

        // Extract meaningful keywords from Job
        List<String> jobKeywords = extractKeywords(jobText);

        List<String> matchingKeywords = new ArrayList<>();
        List<String> missingKeywords = new ArrayList<>();

        for (String keyword : jobKeywords) {
            if (studentText.contains(keyword)) {
                matchingKeywords.add(keyword);
            } else {
                missingKeywords.add(keyword);
            }
        }

        // Calculate Score
        int totalKeywords = jobKeywords.size();
        int atsScore = 0;

        if (totalKeywords > 0) {
            atsScore = (int) (((double) matchingKeywords.size() / totalKeywords) * 100);
        } else {
            atsScore = 100; // If no requirements, perfect match
        }

        // Generate Recommendations
        String recommendations;
        if (atsScore >= 80) {
            recommendations = "Excellent match! Your resume is highly optimized for this role.";
        } else if (atsScore >= 50) {
            recommendations = "Good match, but you should add missing keywords to improve your chances of passing the ATS.";
        } else {
            recommendations = "Low match. Consider tailoring your resume significantly by including the missing keywords and highlighting relevant experience.";
        }

        return new ResumeAtsDTO(atsScore, matchingKeywords, missingKeywords, recommendations);
    }

    private List<String> extractKeywords(String text) {
        // Remove punctuation and special characters, keep alphanumeric
        String cleanedText = text.replaceAll("[^a-zA-Z0-9\\s+#.]", " ");

        // Split by whitespace
        String[] words = cleanedText.split("\\s+");

        return Arrays.stream(words)
                .map(String::trim)
                .filter(w -> w.length() > 2) // Ignore very short words
                .filter(w -> !STOP_WORDS.contains(w)) // Ignore stop words
                .filter(w -> !w.matches("\\d+")) // Ignore purely numeric words
                .distinct()
                .collect(Collectors.toList());
    }
}
