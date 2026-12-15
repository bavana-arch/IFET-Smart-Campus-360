package com.ifet.smartcampus.model;

import jakarta.persistence.*;

@Entity
@Table(name = "alumni_profiles")
public class AlumniProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(name = "graduation_year", nullable = false)
    private Integer graduationYear;

    @Column(name = "department_code", nullable = false, length = 30)
    private String departmentCode;

    @Column(name = "current_company", nullable = false, length = 150)
    private String currentCompany;

    @Column(name = "job_role", nullable = false, length = 150)
    private String jobRole;

    @Column(length = 100)
    private String city;

    @Column(name = "linkedin_url", length = 300)
    private String linkedinUrl;

    @Column(name = "mentoring_available", nullable = false)
    private boolean mentoringAvailable = true;

    public AlumniProfile() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public Integer getGraduationYear() { return graduationYear; }
    public void setGraduationYear(Integer graduationYear) { this.graduationYear = graduationYear; }
    public String getDepartmentCode() { return departmentCode; }
    public void setDepartmentCode(String departmentCode) { this.departmentCode = departmentCode; }
    public String getCurrentCompany() { return currentCompany; }
    public void setCurrentCompany(String currentCompany) { this.currentCompany = currentCompany; }
    public String getJobRole() { return jobRole; }
    public void setJobRole(String jobRole) { this.jobRole = jobRole; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getLinkedinUrl() { return linkedinUrl; }
    public void setLinkedinUrl(String linkedinUrl) { this.linkedinUrl = linkedinUrl; }
    public boolean isMentoringAvailable() { return mentoringAvailable; }
    public void setMentoringAvailable(boolean mentoringAvailable) { this.mentoringAvailable = mentoringAvailable; }
}
