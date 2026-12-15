package com.ifet.smartcampus.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "placements")
public class PlacementDrive {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "company_name", nullable = false, length = 150)
    private String companyName;

    @Column(name = "role_title", nullable = false, length = 150)
    private String roleTitle;

    @Column(name = "package_lpa", nullable = false, length = 60)
    private String packageLpa;

    @Column(name = "drive_date")
    private LocalDate driveDate;

    @Column(name = "eligible_departments", nullable = false, length = 180)
    private String eligibleDepartments;

    @Column(name = "min_cgpa", precision = 4, scale = 2)
    private BigDecimal minCgpa = new BigDecimal("6.00");

    @Column(name = "apply_link", length = 500)
    private String applyLink;

    @Column(name = "is_internship", nullable = false)
    private boolean isInternship = false;

    @Column(columnDefinition = "TEXT")
    private String description;

    public PlacementDrive() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    public String getRoleTitle() { return roleTitle; }
    public void setRoleTitle(String roleTitle) { this.roleTitle = roleTitle; }
    public String getPackageLpa() { return packageLpa; }
    public void setPackageLpa(String packageLpa) { this.packageLpa = packageLpa; }
    public LocalDate getDriveDate() { return driveDate; }
    public void setDriveDate(LocalDate driveDate) { this.driveDate = driveDate; }
    public String getEligibleDepartments() { return eligibleDepartments; }
    public void setEligibleDepartments(String eligibleDepartments) { this.eligibleDepartments = eligibleDepartments; }
    public BigDecimal getMinCgpa() { return minCgpa; }
    public void setMinCgpa(BigDecimal minCgpa) { this.minCgpa = minCgpa; }
    public String getApplyLink() { return applyLink; }
    public void setApplyLink(String applyLink) { this.applyLink = applyLink; }
    public boolean isInternship() { return isInternship; }
    public void setInternship(boolean internship) { isInternship = internship; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
