package com.placement.backend.dto;

import com.placement.backend.domain.SkillEndorsement;

public class SkillEndorsementDTO {
    private Long id;
    private String endorserName;
    private String endorsedStudentName;
    private String skillName;

    public static SkillEndorsementDTO fromEntity(SkillEndorsement endorsement) {
        SkillEndorsementDTO dto = new SkillEndorsementDTO();
        dto.setId(endorsement.getId());
        dto.setEndorserName(endorsement.getEndorser().getName());
        dto.setEndorsedStudentName(endorsement.getEndorsedStudent().getName());
        dto.setSkillName(endorsement.getSkillName());
        return dto;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEndorserName() {
        return endorserName;
    }

    public void setEndorserName(String endorserName) {
        this.endorserName = endorserName;
    }

    public String getEndorsedStudentName() {
        return endorsedStudentName;
    }

    public void setEndorsedStudentName(String endorsedStudentName) {
        this.endorsedStudentName = endorsedStudentName;
    }

    public String getSkillName() {
        return skillName;
    }

    public void setSkillName(String skillName) {
        this.skillName = skillName;
    }
}
