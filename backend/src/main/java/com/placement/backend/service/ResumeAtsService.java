package com.placement.backend.service;

import com.placement.backend.dto.ResumeAtsRequest;
import com.placement.backend.dto.ResumeAtsResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class ResumeAtsService {

    private static final Set<String> TECH_KEYWORDS = Set.of(
            "java", "python", "javascript", "react", "angular", "vue", "spring boot", "node.js",
            "sql", "nosql", "aws", "azure", "docker", "kubernetes", "microservices", "rest", "api",
            "git", "jenkins", "terraform", "typescript", "c++", "c#", "go", "ruby", "django",
            "flask", "html", "css", "mongodb", "postgresql", "mysql", "redis", "kafka", "spark",
            "hadoop", "ai", "machine learning", "data science", "devops", "cloud", "security");

    public ResumeAtsResponse optimizeResume(ResumeAtsRequest request) {
        String resume = request.getResumeText().toLowerCase();
        String jobDesc = request.getJobDescription().toLowerCase();

        // 1. Extract potential keywords from Job Description
        List<String> requiredKeywords = TECH_KEYWORDS.stream()
                .filter(jobDesc::contains)
                .collect(Collectors.toList());

        if (requiredKeywords.isEmpty()) {
            // Fallback for simple keyword extraction
            requiredKeywords = Arrays.stream(jobDesc.split("\\W+"))
                    .filter(word -> word.length() > 3)
                    .distinct()
                    .limit(10)
                    .collect(Collectors.toList());
        }

        // 2. Check for missing keywords in resume
        List<String> missingKeywords = requiredKeywords.stream()
                .filter(keyword -> !resume.contains(keyword))
                .collect(Collectors.toList());

        // 3. Calculate match score
        int totalRequired = requiredKeywords.size();
        int matched = totalRequired - missingKeywords.size();
        int matchScore = totalRequired == 0 ? 0 : (matched * 100) / totalRequired;

        // 4. Generate suggestions
        List<String> suggestions = new ArrayList<>();
        if (matchScore < 50) {
            suggestions.add("Your resume significantly lacks the core keywords required for this role.");
            suggestions.add("Focus on highlighting projects that use "
                    + String.join(", ", requiredKeywords.subList(0, Math.min(3, requiredKeywords.size()))));
        } else if (matchScore < 80) {
            suggestions.add("Good match! Adding "
                    + String.join(", ", missingKeywords.subList(0, Math.min(2, missingKeywords.size())))
                    + " could help you get past the ATS.");
        } else {
            suggestions.add("Excellent match! You are well-optimized for this role.");
        }

        suggestions.add("Ensure your contact information is at the top of the resume.");
        suggestions.add("Use action verbs like 'Developed', 'Led', 'Reduced' to describe your impact.");

        // 5. Overall feedback
        String feedback = generateFeedback(matchScore, missingKeywords);

        return new ResumeAtsResponse(matchScore, missingKeywords, suggestions, feedback);
    }

    private String generateFeedback(int score, List<String> missing) {
        if (score > 85)
            return "Your resume is highly optimized for this position. Great job!";
        if (score > 60)
            return "You have a solid foundation, but adding a few missing technical keywords will increase your visibility.";
        if (missing.isEmpty())
            return "All keywords matched, but consider quantifying your achievements with numbers.";
        return "I recommend updating your resume to include more terms from the job description to improve your ATS ranking.";
    }
}
