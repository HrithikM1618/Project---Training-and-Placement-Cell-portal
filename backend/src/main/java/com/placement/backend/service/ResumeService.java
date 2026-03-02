package com.placement.backend.service;

import com.placement.backend.dto.ResumeDTO;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class ResumeService {

    public ResumeDTO parseResume(MultipartFile file) throws IOException {
        String text;
        try (PDDocument document = PDDocument.load(file.getInputStream())) {
            PDFTextStripper stripper = new PDFTextStripper();
            text = stripper.getText(document);
        }

        String email = extractEmail(text);
        String phone = extractPhone(text);
        List<String> skills = extractSkills(text);
        String name = extractName(text, email); // Simple heuristic

        return new ResumeDTO(name, email, phone, "", skills, text);
    }

    private String extractEmail(String text) {
        Matcher m = Pattern.compile("[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\\.[a-zA-Z0-9-.]+").matcher(text);
        return m.find() ? m.group() : "";
    }

    private String extractPhone(String text) {
        Matcher m = Pattern.compile("(\\+?\\d{1,3}[-.\\s]?)?\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}").matcher(text);
        return m.find() ? m.group() : "";
    }

    private List<String> extractSkills(String text) {
        List<String> foundSkills = new ArrayList<>();
        String[] commonSkills = { "Java", "Python", "C++", "JavaScript", "React", "Spring", "SQL", "HTML", "CSS", "AWS",
                "Docker" };
        String lowerText = text.toLowerCase();

        for (String skill : commonSkills) {
            if (lowerText.contains(skill.toLowerCase())) {
                foundSkills.add(skill);
            }
        }
        return foundSkills;
    }

    private String extractName(String text, String email) {
        // Very basic heuristic: First line that isn't empty and doesn't look like
        // generic header
        String[] lines = text.split("\\r?\\n");
        for (String line : lines) {
            line = line.trim();
            if (!line.isEmpty() && !line.equalsIgnoreCase("Resume") && !line.contains("@")) {
                return line;
            }
        }
        return "";
    }
}
