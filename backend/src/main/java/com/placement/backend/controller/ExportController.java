package com.placement.backend.controller;

import com.placement.backend.service.ExportService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/export")
@Tag(name = "Admin Export", description = "Admin-only endpoints for data export")
public class ExportController {

    private final ExportService exportService;

    public ExportController(ExportService exportService) {
        this.exportService = exportService;
    }

    @GetMapping("/students")
    @Operation(summary = "Export all students to CSV")
    public ResponseEntity<String> exportStudents() {
        return createCsvResponse(exportService.exportStudentsCSV(), "students.csv");
    }

    @GetMapping("/jobs")
    @Operation(summary = "Export all jobs to CSV")
    public ResponseEntity<String> exportJobs() {
        return createCsvResponse(exportService.exportJobsCSV(), "jobs.csv");
    }

    @GetMapping("/applications")
    @Operation(summary = "Export all applications to CSV")
    public ResponseEntity<String> exportApplications() {
        return createCsvResponse(exportService.exportApplicationsCSV(), "applications.csv");
    }

    private ResponseEntity<String> createCsvResponse(String data, String filename) {
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + filename)
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(data);
    }
}
