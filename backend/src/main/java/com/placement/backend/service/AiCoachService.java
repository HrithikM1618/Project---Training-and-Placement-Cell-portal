package com.placement.backend.service;

import com.placement.backend.domain.Interview;
import com.placement.backend.domain.Job;
import com.placement.backend.domain.StudentProfile;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AiCoachService {

    public Map<String, Object> generatePrepHints(Interview interview, StudentProfile profile) {
        Job job = interview.getApplication().getJob();
        Map<String, Object> hints = new HashMap<>();

        List<String> technicalQuestions = new ArrayList<>();
        List<String> behavioralQuestions = new ArrayList<>();
        List<String> keyTips = new ArrayList<>();

        String role = job.getTitle().toLowerCase();

        // Logical question generation based on role keywords
        if (role.contains("developer") || role.contains("engineer") || role.contains("software")) {
            technicalQuestions.add("Describe the most challenging bug you've solved recently.");
            technicalQuestions.add("Explain the difference between SQL and NoSQL databases for this role.");
            technicalQuestions.add("How would you optimize a slow API endpoint?");
            keyTips.add("Be ready to discuss system design and clean code principles.");
        } else if (role.contains("analyst") || role.contains("data")) {
            technicalQuestions.add("How do you handle missing or noisy data in your analysis?");
            technicalQuestions.add("Explain the difference between a join and a union in SQL.");
            keyTips.add("Focus on your ability to translate data into business insights.");
        }

        behavioralQuestions.add("Tell me about a time you worked in a team and faced a conflict.");
        behavioralQuestions.add("Why are you interested in " + job.getCompanyName() + "?");
        behavioralQuestions.add("Where do you see yourself in 5 years in this industry?");

        keyTips.add("Research the company's recent news and core values.");
        keyTips.add("Prepare 2-3 questions to ask the interviewer at the end.");

        hints.put("technicalQuestions", technicalQuestions);
        hints.put("behavioralQuestions", behavioralQuestions);
        hints.put("keyTips", keyTips);
        hints.put("roleContext", "Focusing on your experience with "
                + (profile.getSkills() != null ? profile.getSkills() : "your core projects"));

        return hints;
    }
}
