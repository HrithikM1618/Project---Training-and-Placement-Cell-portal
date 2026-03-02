package com.placement.backend.service;

import com.placement.backend.domain.ApplicationStatus;
import com.placement.backend.domain.JobStatus;
import com.placement.backend.domain.OfferLetter;
import com.placement.backend.dto.AnalyticsDTO;
import com.placement.backend.repository.ApplicationRepository;
import com.placement.backend.repository.JobRepository;
import com.placement.backend.repository.StudentProfileRepository;
import com.placement.backend.repository.OfferLetterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AnalyticsService {

    @Autowired
    private StudentProfileRepository studentProfileRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private OfferLetterRepository offerLetterRepository;

    public AnalyticsDTO getDashboardAnalytics() {
        long totalStudents = studentProfileRepository.count();
        // Assuming 'placed' logic or just generic count. For now, we can count ACCEPTED
        // applications as 'placed' roughly?
        // Or if StudentProfile has a 'isPlaced' flag? Let's check
        // StudentProfileRepository first or just count ACCEPTED applications as a proxy
        // for now.
        // Actually, let's keep it simple: total students, total jobs, active jobs.

        long placedStudents = applicationRepository.countByStatus(ApplicationStatus.ACCEPTED); // Proxy for now
        long totalJobs = jobRepository.count();
        long activeJobs = jobRepository.countByStatus(JobStatus.OPEN); // Assuming OPEN is a status

        Map<String, Long> applicationsByStatus = new HashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            applicationsByStatus.put(status.name(), applicationRepository.countByStatus(status));
        }

        // Calculate Monthly Applications
        java.util.List<com.placement.backend.domain.JobApplication> allApps = applicationRepository.findAll();
        Map<String, Long> monthlyApps = new java.util.LinkedHashMap<>();
        // Initialize months roughly
        String[] months = { "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec" };
        for (String m : months)
            monthlyApps.put(m, 0L);

        for (com.placement.backend.domain.JobApplication app : allApps) {
            if (app.getAppliedAt() != null) {
                int mIdx = app.getAppliedAt().getMonthValue() - 1;
                String monthName = months[mIdx];
                monthlyApps.put(monthName, monthlyApps.get(monthName) + 1);
            }
        }

        // Calculate Top Companies (by number of jobs posted)
        java.util.List<com.placement.backend.domain.Job> allJobs = jobRepository.findAll();
        Map<String, Long> companyJobCounts = new HashMap<>();
        for (com.placement.backend.domain.Job j : allJobs) {
            String cName = j.getCompany().getName() != null ? j.getCompany().getName() : "Unknown";
            companyJobCounts.put(cName, companyJobCounts.getOrDefault(cName, 0L) + 1);
        }

        java.util.List<Map<String, Object>> topCompanies = companyJobCounts.entrySet().stream()
                .sorted((e1, e2) -> e2.getValue().compareTo(e1.getValue()))
                .limit(5)
                .map(e -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("name", e.getKey());
                    map.put("jobCount", e.getValue());
                    return map;
                })
                .collect(java.util.stream.Collectors.toList());

        // Advanced Analytics

        // 1. Placement Rate
        Double placementRate = 0.0;
        if (totalStudents > 0) {
            placementRate = ((double) placedStudents / totalStudents) * 100;
        }

        // 2. Average CTC
        java.util.List<OfferLetter> allOffers = offerLetterRepository.findAll();
        Double averageCTC = 0.0;
        if (!allOffers.isEmpty()) {
            double totalSalary = 0;
            int count = 0;
            for (OfferLetter offer : allOffers) {
                if (offer.getBaseSalary() != null) {
                    totalSalary += offer.getBaseSalary();
                    count++;
                }
            }
            if (count > 0) {
                averageCTC = totalSalary / count;
            }
        }

        // 3. Top Roles
        Map<String, Long> roleCounts = new HashMap<>();
        for (com.placement.backend.domain.Job j : allJobs) {
            String title = j.getTitle() != null ? j.getTitle() : "Unknown";
            roleCounts.put(title, roleCounts.getOrDefault(title, 0L) + 1); // rough representation: jobs created by
                                                                           // title
        }

        // Also might want to count hires by role, but let's just do demand by title for
        // now.
        for (com.placement.backend.domain.JobApplication app : allApps) {
            if (app.getStatus() == ApplicationStatus.ACCEPTED || app.getStatus() == ApplicationStatus.OFFER_ACCEPTED) {
                String title = app.getJob().getTitle() != null ? app.getJob().getTitle() : "Unknown";
                roleCounts.put(title, roleCounts.getOrDefault(title, 0L) + 10); // weight actual hires more
            }
        }

        java.util.List<Map<String, Object>> topRoles = roleCounts.entrySet().stream()
                .sorted((e1, e2) -> e2.getValue().compareTo(e1.getValue()))
                .limit(5)
                .map(e -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("name", e.getKey());
                    map.put("score", e.getValue());
                    return map;
                })
                .collect(java.util.stream.Collectors.toList());

        AnalyticsDTO dto = new AnalyticsDTO(totalStudents, placedStudents, totalJobs, activeJobs, applicationsByStatus,
                monthlyApps, topCompanies);
        dto.setPlacementRate(placementRate);
        dto.setAverageCTC(averageCTC);
        dto.setTopRoles(topRoles);
        return dto;
    }
}
