package com.placement.backend.controller;

import com.placement.backend.dto.AnalyticsDTO;
import com.placement.backend.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/analytics")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/dashboard")
    public ResponseEntity<AnalyticsDTO> getDashboardAnalytics() {
        return ResponseEntity.ok(analyticsService.getDashboardAnalytics());
    }

    @GetMapping("/monthly-applications")
    public ResponseEntity<java.util.Map<String, Long>> getMonthlyApplications() {
        return ResponseEntity.ok(analyticsService.getDashboardAnalytics().getMonthlyApplications());
    }

    @GetMapping("/top-companies")
    public ResponseEntity<java.util.List<java.util.Map<String, Object>>> getTopCompanies() {
        return ResponseEntity.ok(analyticsService.getDashboardAnalytics().getTopCompanies());
    }

    @GetMapping("/top-roles")
    public ResponseEntity<java.util.List<java.util.Map<String, Object>>> getTopRoles() {
        return ResponseEntity.ok(analyticsService.getDashboardAnalytics().getTopRoles());
    }

    @GetMapping("/admin/stats")
    public ResponseEntity<java.util.Map<String, Object>> getAdminStats() {
        AnalyticsDTO dto = analyticsService.getDashboardAnalytics();
        java.util.Map<String, Object> stats = new java.util.HashMap<>();
        stats.put("placementRate", dto.getPlacementRate());
        stats.put("averageCTC", dto.getAverageCTC());
        stats.put("totalStudents", dto.getTotalStudents());
        stats.put("totalJobs", dto.getTotalJobs());
        return ResponseEntity.ok(stats);
    }
}
