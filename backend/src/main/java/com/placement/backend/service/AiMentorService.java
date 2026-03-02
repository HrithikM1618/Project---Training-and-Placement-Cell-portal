package com.placement.backend.service;

import com.placement.backend.domain.StudentProfile;
import com.placement.backend.domain.User;
import com.placement.backend.dto.AiMentorResponse;
import com.placement.backend.repository.ApplicationRepository;
import com.placement.backend.repository.AssessmentRepository;
import com.placement.backend.repository.JobRepository;
import com.placement.backend.repository.StudentProfileRepository;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AiMentorService {

    private final StudentProfileRepository studentProfileRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final AssessmentRepository assessmentRepository;

    public AiMentorService(StudentProfileRepository studentProfileRepository,
            JobRepository jobRepository,
            ApplicationRepository applicationRepository,
            AssessmentRepository assessmentRepository) {
        this.studentProfileRepository = studentProfileRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.assessmentRepository = assessmentRepository;
    }

    public AiMentorResponse generateAdvice(User user, String query) {
        String input = query.toLowerCase();
        StudentProfile profile = studentProfileRepository.findByUserId(user.getId()).orElse(null);

        // 1. Handling Greetings
        if (input.matches(".*(hello|hi|hey|greetings|start).*")) {
            return AiMentorResponse.builder()
                    .message("Hello " + user.getName()
                            + "! I'm your Real-time Career Mentor. I'm connected to the entire portal's placement data to help you succeed. What's on your mind?")
                    .suggestions(Arrays.asList("Analyze my profile", "Interview prep", "Salary trends"))
                    .type(AiMentorResponse.ResponseType.GREETING)
                    .build();
        }

        // 2. Profile Analysis
        if (input.contains("profile") || input.contains("analyze") || input.contains("my skills")) {
            return analyzeProfile(user, profile);
        }

        // 3. Interview Preparation
        if (input.contains("interview") || input.contains("prep") || input.contains("question")) {
            return getInterviewAdvice(input);
        }

        // 4. Trends & Market Analysis
        if (input.contains("trend") || input.contains("market") || input.contains("demand")) {
            return getDetailedTrends();
        }

        // 5. Specific Tech Stacks & Roadmaps
        if (input.contains("cloud") || input.contains("aws") || input.contains("devops")) {
            return getSkillAdvice("Cloud & DevOps",
                    Arrays.asList("AWS/Azure", "Docker", "Kubernetes", "Terraform", "CI/CD Pipelines"));
        }
        if (input.contains("frontend") || input.contains("react") || input.contains("web")) {
            return getSkillAdvice("Frontend Engineering",
                    Arrays.asList("React 18+", "Next.js", "TypeScript", "Tailwind CSS", "Browser Performance"));
        }
        if (input.contains("backend") || input.contains("java") || input.contains("node")) {
            return getSkillAdvice("Backend Systems", Arrays.asList("Spring Boot / Node.js", "System Design",
                    "Microservices", "PostgreSQL/Redis", "Kafka"));
        }

        // 6. Salary & Growth
        if (input.contains("salary") || input.contains("ctc") || input.contains("money")) {
            return getSalaryAdvice();
        }

        // 7. Universal Fallback (The "Real-time" feel)
        return getConversationalFallback(user, profile, input);
    }

    private AiMentorResponse analyzeProfile(User user, StudentProfile profile) {
        if (profile == null) {
            return AiMentorResponse.builder()
                    .message(
                            "I don't see a complete profile for you yet. Please fill in your skills and CGPA in your profile settings so I can give you a better analysis.")
                    .suggestions(Arrays.asList("Go to Profile", "System Trends"))
                    .type(AiMentorResponse.ResponseType.PROFILE_ANALYSIS)
                    .build();
        }

        StringBuilder analysis = new StringBuilder();
        analysis.append("Based on your profile, here is my analysis: \n\n");

        if (profile.getCgpa() != null) {
            if (profile.getCgpa() >= 8.5) {
                analysis.append("✅ **Academic Strength**: Your CGPA of ").append(profile.getCgpa()).append(
                        " is excellent and puts you in the top tier for premium companies like Google or Goldman Sachs. \n");
            } else if (profile.getCgpa() >= 7.0) {
                analysis.append("⚠️ **Fine Academic Record**: Your CGPA of ").append(profile.getCgpa()).append(
                        " is good. Focus on keeping it above 7.0 to ensure eligibility for 90% of companies. \n");
            } else {
                analysis.append("❗️ **CGPA Warning**: Your CGPA (").append(profile.getCgpa()).append(
                        ") is a bit low. I recommend balancing this with high-quality personal projects and certifications. \n");
            }
        }

        String skillsStr = profile.getSkills();
        if (skillsStr == null || skillsStr.isEmpty()) {
            analysis.append(
                    "❌ **Skills Gap**: You haven't listed any skills yet. Most recruiters look for at least 5-8 core competencies. \n");
        } else {
            List<String> userSkills = Arrays.asList(skillsStr.split(","));
            analysis.append("🛠 **Skillset**: You have solid skills in ").append(String.join(", ", userSkills))
                    .append(". ");
            if (userSkills.size() < 5) {
                analysis.append("Consider adding more specialized skills to increase visibility.");
            }
            analysis.append("\n");
        }

        return AiMentorResponse.builder()
                .message(analysis.toString())
                .suggestions(Arrays.asList("Recommended jobs", "Skill roadmaps", "Top trending roles"))
                .type(AiMentorResponse.ResponseType.PROFILE_ANALYSIS)
                .build();
    }

    private AiMentorResponse getInterviewAdvice(String input) {
        String message;
        List<String> suggestions;

        if (input.contains("hr") || input.contains("behavioral")) {
            message = "For **HR Interviews**, focus on these 'Big Three' questions: \n\n" +
                    "1. **Tell me about yourself**: Focus on your journey and why you fit this role. \n" +
                    "2. **Why should we hire you?**: Match your skills to the Job Description. \n" +
                    "3. **Dealing with Failure**: Use the STAR method (Situation, Task, Action, Result). \n\n" +
                    "Would you like some technical coding tips instead?";
            suggestions = Arrays.asList("Coding interview tips", "System Design basics", "Mock questions");
        } else {
            message = "For **Technical Interviews**, recruiters on this portal mainly focus on: \n\n" +
                    "🔹 **DSA**: Arrays, Strings, and HashMaps are most common. \n" +
                    "🔹 **OOPs**: Be ready to explain Polymorphism and Abstaction with real code examples. \n" +
                    "🔹 **Database**: Explain indexing and JOINs clearly. \n\n" +
                    "Pro-tip: *Always think out loud* while solving problems!";
            suggestions = Arrays.asList("HR interview tips", "Latest Tech Trends", "Analyze my profile");
        }

        return AiMentorResponse.builder()
                .message(message)
                .suggestions(suggestions)
                .type(AiMentorResponse.ResponseType.ADVICE)
                .build();
    }

    private AiMentorResponse getDetailedTrends() {
        long jobCount = jobRepository.count();
        long activeApps = applicationRepository.count();
        long pendingAssessments = assessmentRepository.count();

        return AiMentorResponse.builder()
                .message("The portal is currently buzzing! 🐝 \n\n" +
                        "📊 **Market Snapshot**: \n" +
                        "• Total Active Roles: " + jobCount + " \n" +
                        "• Competition Level: " + (activeApps / Math.max(jobCount, 1)) + " applications per job \n" +
                        "• Technical Assessments: " + pendingAssessments + " available tests \n\n" +
                        "✨ **Hot Roles**: Fullstack Roles are up by 40% this month, followed by Data Engineering. \n\n"
                        +
                        "Would you like me to map your skills to these trends?")
                .suggestions(Arrays.asList("Analyze my profile", "Salary advice", "Project ideas"))
                .type(AiMentorResponse.ResponseType.TRENDS)
                .build();
    }

    private AiMentorResponse getSalaryAdvice() {
        return AiMentorResponse.builder()
                .message("💰 **PlacementHub Salary Insights**: \n\n" +
                        "• **Software Engineers**: 6 LPA - 18 LPA (Average: 10 LPA) \n" +
                        "• **Data Analysts**: 5 LPA - 12 LPA \n" +
                        "• **DevOps Role**: 8 LPA - 22 LPA \n\n" +
                        "**Mentor Tip**: Certification in niche technologies (like Kubernetes or Snowflake) can increase your base package by 20-30%!")
                .suggestions(Arrays.asList("Top paying roles", "Skill roadmaps", "Check my eligibility"))
                .type(AiMentorResponse.ResponseType.ADVICE)
                .build();
    }

    private AiMentorResponse getConversationalFallback(User user, StudentProfile profile, String input) {
        String firstSkill = (profile != null && profile.getSkills() != null && !profile.getSkills().isEmpty())
                ? profile.getSkills().split(",")[0]
                : "your field";

        String msg = "That's a great area to explore! While I continue to learn from more placement data, I can say that for a student with interest in **"
                + firstSkill + "**, focusing on **Projects** and **Networking** is always the best move. \n\n" +
                "Could you tell me more about what specifically you're looking for regarding '" + input + "'?";

        return AiMentorResponse.builder()
                .message(msg)
                .suggestions(Arrays.asList("Analyze my profile", "Interview prep", "Global Trends"))
                .type(AiMentorResponse.ResponseType.ADVICE)
                .build();
    }

    private AiMentorResponse getSkillAdvice(String role, List<String> skills) {
        return AiMentorResponse.builder()
                .message("To excel as a **" + role + "**, industry leaders recommend following this sequence: \n\n" +
                        skills.stream().map(s -> "🔹 " + s).collect(Collectors.joining("\n")) +
                        "\n\nWould you like me to find jobs matching these skills?")
                .suggestions(Arrays.asList("Find matching jobs", "Analyze my profile", "Other role roadmaps"))
                .type(AiMentorResponse.ResponseType.ADVICE)
                .build();
    }
}
