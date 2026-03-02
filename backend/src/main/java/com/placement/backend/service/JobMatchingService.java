package com.placement.backend.service;

import com.placement.backend.domain.Job;
import com.placement.backend.domain.StudentProfile;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

/**
 * AI-powered job matching service using Jaccard similarity between
 * student skills and job requirements/description.
 */
@Service
public class JobMatchingService {

    /**
     * Returns a match score 0–100 between a student profile and a job.
     */
    public int calculateMatchScore(StudentProfile profile, Job job) {
        if (profile == null || profile.getSkills() == null || job == null) {
            return 0;
        }

        Set<String> studentSkills = tokenize(profile.getSkills());
        Set<String> jobKeywords = new HashSet<>();

        if (job.getRequirements() != null) {
            jobKeywords.addAll(tokenize(job.getRequirements()));
        }
        if (job.getDescription() != null) {
            jobKeywords.addAll(tokenize(job.getDescription()));
        }

        if (jobKeywords.isEmpty() || studentSkills.isEmpty()) {
            return 0;
        }

        // Jaccard similarity: |A ∩ B| / |A ∪ B|
        Set<String> intersection = new HashSet<>(studentSkills);
        intersection.retainAll(jobKeywords);

        Set<String> union = new HashSet<>(studentSkills);
        union.addAll(jobKeywords);

        double jaccard = (double) intersection.size() / union.size();
        // Scale: pure Jaccard is often low; boost it for UX (cap at 100)
        int score = (int) Math.min(100, Math.round(jaccard * 300));
        return score;
    }

    public String getMatchLabel(int score) {
        if (score >= 70)
            return "HIGH";
        if (score >= 40)
            return "MEDIUM";
        return "LOW";
    }

    // Tokenize a string: lowercase, split by non-word chars, remove stop words
    private Set<String> tokenize(String text) {
        if (text == null || text.isBlank())
            return Collections.emptySet();

        Set<String> stopWords = Set.of("the", "and", "or", "a", "an", "in", "to", "of",
                "for", "with", "you", "we", "is", "are", "be", "as", "at", "by",
                "our", "your", "that", "this", "will", "can", "have", "has", "on",
                "not", "it", "its", "from", "us", "do", "must", "should", "would");

        return Arrays.stream(text.toLowerCase().split("[^a-z0-9+#.]+"))
                .filter(t -> t.length() >= 2)
                .filter(t -> !stopWords.contains(t))
                .collect(Collectors.toSet());
    }
}
