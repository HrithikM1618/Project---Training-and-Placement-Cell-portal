package com.placement.backend.controller;

import com.placement.backend.dto.ResumeDTO;
import com.placement.backend.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/resume")
public class ResumeController {

    @Autowired
    private ResumeService resumeService;

    @PostMapping("/parse")
    public ResponseEntity<ResumeDTO> parseResume(@RequestParam("file") MultipartFile file) {
        try {
            return ResponseEntity.ok(resumeService.parseResume(file));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
