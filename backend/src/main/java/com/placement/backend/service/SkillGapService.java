package com.placement.backend.service;

import com.placement.backend.domain.Job;
import com.placement.backend.domain.JobStatus;
import com.placement.backend.domain.StudentProfile;
import com.placement.backend.repository.JobRepository;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class SkillGapService {

    private final JobRepository jobRepository;

    public SkillGapService(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public Map<String, Object> calculateHeatmapData(StudentProfile profile) {
        List<Job> allOpenJobs = jobRepository.findByStatus(JobStatus.OPEN);

        // Aggregate job skills
        Map<String, Integer> marketSkillDemand = new HashMap<>();
        for (Job job : allOpenJobs) {
            Set<String> skills = extractSkills(job.getRequirements() + " " + job.getDescription());
            for (String skill : skills) {
                marketSkillDemand.put(skill, marketSkillDemand.getOrDefault(skill, 0) + 1);
            }
        }

        // Get top 8 skills in market demand
        List<Map.Entry<String, Integer>> topSkills = marketSkillDemand.entrySet().stream()
                .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
                .limit(8)
                .collect(Collectors.toList());

        Set<String> studentSkills = extractSkills(profile.getSkills());

        List<Map<String, Object>> radarData = new ArrayList<>();
        for (Map.Entry<String, Integer> entry : topSkills) {
            String skill = entry.getKey();
            Map<String, Object> dataPoint = new HashMap<>();
            dataPoint.put("subject", skill);
            dataPoint.put("A", studentSkills.contains(skill) ? 100 : 20); // Normalized student score
            dataPoint.put("fullMark", 100);
            radarData.add(dataPoint);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("radarData", radarData);
        response.put("topGaps", topSkills.stream()
                .filter(e -> !studentSkills.contains(e.getKey()))
                .map(Map.Entry::getKey)
                .limit(3)
                .collect(Collectors.toList()));

        return response;
    }

    private Set<String> extractSkills(String text) {
        if (text == null)
            return new HashSet<>();
        // Basic keyword extractor (can be enhanced with AI)
        Set<String> keywords = new HashSet<>(Arrays.asList(
                "java", "python", "javascript", "react", "spring", "node", "sql", "aws", "docker", "kubernetes",
                "c++", "c#", "ruby", "php", "typescript", "angular", "vue", "flutter", "react native",
                "express", "mongodb", "postgresql", "oracle", "git", "jenkins", "terraform", "ansible",
                "machine learning", "data science", "nlp", "ai", "blockchain", "cloud", "devops", "qa"));

        Set<String> found = new HashSet<>();
        String lowerText = text.toLowerCase();
        for (String kw : keywords) {
            if (lowerText.contains(kw)) {
                found.add(kw);
            }
        }
        return found;
    }
}
