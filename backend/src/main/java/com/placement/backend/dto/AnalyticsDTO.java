package com.placement.backend.dto;

import java.util.Map;

public class AnalyticsDTO {
    private long totalStudents;
    private long placedStudents;
    private long totalJobs;
    private long activeJobs;
    private Map<String, Long> applicationsByStatus;
    private Map<String, Long> monthlyApplications;
    private java.util.List<Map<String, Object>> topCompanies;
    private Double placementRate;
    private Double averageCTC;
    private java.util.List<Map<String, Object>> topRoles;

    public AnalyticsDTO() {
    }

    public AnalyticsDTO(long totalStudents, long placedStudents, long totalJobs, long activeJobs,
            Map<String, Long> applicationsByStatus,
            Map<String, Long> monthlyApplications,
            java.util.List<Map<String, Object>> topCompanies) {
        this.totalStudents = totalStudents;
        this.placedStudents = placedStudents;
        this.totalJobs = totalJobs;
        this.activeJobs = activeJobs;
        this.applicationsByStatus = applicationsByStatus;
        this.monthlyApplications = monthlyApplications;
        this.topCompanies = topCompanies;
    }

    public AnalyticsDTO(long totalStudents, long placedStudents, long totalJobs, long activeJobs,
            Map<String, Long> applicationsByStatus,
            Map<String, Long> monthlyApplications,
            java.util.List<Map<String, Object>> topCompanies,
            Double placementRate,
            Double averageCTC,
            java.util.List<Map<String, Object>> topRoles) {
        this.totalStudents = totalStudents;
        this.placedStudents = placedStudents;
        this.totalJobs = totalJobs;
        this.activeJobs = activeJobs;
        this.applicationsByStatus = applicationsByStatus;
        this.monthlyApplications = monthlyApplications;
        this.topCompanies = topCompanies;
        this.placementRate = placementRate;
        this.averageCTC = averageCTC;
        this.topRoles = topRoles;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getPlacedStudents() {
        return placedStudents;
    }

    public void setPlacedStudents(long placedStudents) {
        this.placedStudents = placedStudents;
    }

    public long getTotalJobs() {
        return totalJobs;
    }

    public void setTotalJobs(long totalJobs) {
        this.totalJobs = totalJobs;
    }

    public long getActiveJobs() {
        return activeJobs;
    }

    public void setActiveJobs(long activeJobs) {
        this.activeJobs = activeJobs;
    }

    public Map<String, Long> getApplicationsByStatus() {
        return applicationsByStatus;
    }

    public void setApplicationsByStatus(Map<String, Long> applicationsByStatus) {
        this.applicationsByStatus = applicationsByStatus;
    }

    public Map<String, Long> getMonthlyApplications() {
        return monthlyApplications;
    }

    public void setMonthlyApplications(Map<String, Long> monthlyApplications) {
        this.monthlyApplications = monthlyApplications;
    }

    public java.util.List<Map<String, Object>> getTopCompanies() {
        return topCompanies;
    }

    public void setTopCompanies(java.util.List<Map<String, Object>> topCompanies) {
        this.topCompanies = topCompanies;
    }

    public Double getPlacementRate() {
        return placementRate;
    }

    public void setPlacementRate(Double placementRate) {
        this.placementRate = placementRate;
    }

    public Double getAverageCTC() {
        return averageCTC;
    }

    public void setAverageCTC(Double averageCTC) {
        this.averageCTC = averageCTC;
    }

    public java.util.List<Map<String, Object>> getTopRoles() {
        return topRoles;
    }

    public void setTopRoles(java.util.List<Map<String, Object>> topRoles) {
        this.topRoles = topRoles;
    }
}
