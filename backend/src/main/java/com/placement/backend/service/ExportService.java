package com.placement.backend.service;

import com.placement.backend.domain.*;
import com.placement.backend.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExportService {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    public ExportService(UserRepository userRepository, JobRepository jobRepository,
            ApplicationRepository applicationRepository) {
        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    public String exportStudentsCSV() {
        List<User> students = userRepository.findAll().stream()
                .filter(u -> u.getRole() == Role.STUDENT)
                .toList();

        StringBuilder csv = new StringBuilder("ID,Name,Email,Status\n");
        for (User s : students) {
            csv.append(s.getId()).append(",")
                    .append(s.getName()).append(",")
                    .append(s.getEmail()).append(",")
                    .append(s.getRole()).append("\n");
        }
        return csv.toString();
    }

    public String exportJobsCSV() {
        List<Job> jobs = jobRepository.findAll();
        StringBuilder csv = new StringBuilder("ID,Title,Company,Location,Salary,Status\n");
        for (Job j : jobs) {
            csv.append(j.getId()).append(",")
                    .append(j.getTitle()).append(",")
                    .append(j.getCompanyName()).append(",")
                    .append(j.getLocation()).append(",")
                    .append(j.getSalary()).append(",")
                    .append(j.getStatus()).append("\n");
        }
        return csv.toString();
    }

    public String exportApplicationsCSV() {
        List<JobApplication> apps = applicationRepository.findAll();
        StringBuilder csv = new StringBuilder("ID,Student,Job,Company,Status,AppliedAt\n");
        for (JobApplication a : apps) {
            csv.append(a.getId()).append(",")
                    .append(a.getStudent().getName()).append(",")
                    .append(a.getJob().getTitle()).append(",")
                    .append(a.getJob().getCompanyName()).append(",")
                    .append(a.getStatus()).append(",")
                    .append(a.getAppliedAt()).append("\n");
        }
        return csv.toString();
    }
}
