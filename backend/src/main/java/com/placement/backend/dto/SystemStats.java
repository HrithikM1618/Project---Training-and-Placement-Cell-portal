package com.placement.backend.dto;

import java.util.Objects;

public class SystemStats {
    private long totalStudents;
    private long totalCompanies;
    private long activeJobs;
    private long totalApplications;
    private long placements;

    public SystemStats() {
    }

    public SystemStats(long totalStudents, long totalCompanies, long activeJobs, long totalApplications,
            long placements) {
        this.totalStudents = totalStudents;
        this.totalCompanies = totalCompanies;
        this.activeJobs = activeJobs;
        this.totalApplications = totalApplications;
        this.placements = placements;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getTotalCompanies() {
        return totalCompanies;
    }

    public void setTotalCompanies(long totalCompanies) {
        this.totalCompanies = totalCompanies;
    }

    public long getActiveJobs() {
        return activeJobs;
    }

    public void setActiveJobs(long activeJobs) {
        this.activeJobs = activeJobs;
    }

    public long getTotalApplications() {
        return totalApplications;
    }

    public void setTotalApplications(long totalApplications) {
        this.totalApplications = totalApplications;
    }

    public long getPlacements() {
        return placements;
    }

    public void setPlacements(long placements) {
        this.placements = placements;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o)
            return true;
        if (o == null || getClass() != o.getClass())
            return false;
        SystemStats that = (SystemStats) o;
        return totalStudents == that.totalStudents && totalCompanies == that.totalCompanies
                && activeJobs == that.activeJobs && totalApplications == that.totalApplications
                && placements == that.placements;
    }

    @Override
    public int hashCode() {
        return Objects.hash(totalStudents, totalCompanies, activeJobs, totalApplications, placements);
    }

    @Override
    public String toString() {
        return "SystemStats{" +
                "totalStudents=" + totalStudents +
                ", totalCompanies=" + totalCompanies +
                ", activeJobs=" + activeJobs +
                ", totalApplications=" + totalApplications +
                ", placements=" + placements +
                '}';
    }

    public static SystemStatsBuilder builder() {
        return new SystemStatsBuilder();
    }

    public static class SystemStatsBuilder {
        private long totalStudents;
        private long totalCompanies;
        private long activeJobs;
        private long totalApplications;
        private long placements;

        SystemStatsBuilder() {
        }

        public SystemStatsBuilder totalStudents(long totalStudents) {
            this.totalStudents = totalStudents;
            return this;
        }

        public SystemStatsBuilder totalCompanies(long totalCompanies) {
            this.totalCompanies = totalCompanies;
            return this;
        }

        public SystemStatsBuilder activeJobs(long activeJobs) {
            this.activeJobs = activeJobs;
            return this;
        }

        public SystemStatsBuilder totalApplications(long totalApplications) {
            this.totalApplications = totalApplications;
            return this;
        }

        public SystemStatsBuilder placements(long placements) {
            this.placements = placements;
            return this;
        }

        public SystemStats build() {
            return new SystemStats(totalStudents, totalCompanies, activeJobs, totalApplications, placements);
        }

        public String toString() {
            return "SystemStats.SystemStatsBuilder(totalStudents=" + this.totalStudents + ", totalCompanies="
                    + this.totalCompanies + ", activeJobs=" + this.activeJobs + ", totalApplications="
                    + this.totalApplications + ", placements=" + this.placements + ")";
        }
    }
}
