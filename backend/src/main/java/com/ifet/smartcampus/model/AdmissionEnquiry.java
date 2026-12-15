package com.ifet.smartcampus.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "admission_enquiries")
public class AdmissionEnquiry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "applicant_name", nullable = false, length = 150)
    private String applicantName;

    @Column(nullable = false, length = 150)
    private String email;

    @Column(nullable = false, length = 30)
    private String phone;

    @Column(name = "preferred_department", nullable = false, length = 80)
    private String preferredDepartment;

    @Column(nullable = false, length = 100)
    private String qualification;

    @Column(name = "cutoff_or_score", length = 40)
    private String cutoffOrScore;

    @Column(columnDefinition = "TEXT")
    private String message;

    @Column(nullable = false, length = 30)
    private String status = "NEW";

    @Column(name = "created_at")
    private Instant createdAt = Instant.now();

    public AdmissionEnquiry() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getApplicantName() { return applicantName; }
    public void setApplicantName(String applicantName) { this.applicantName = applicantName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getPreferredDepartment() { return preferredDepartment; }
    public void setPreferredDepartment(String preferredDepartment) { this.preferredDepartment = preferredDepartment; }
    public String getQualification() { return qualification; }
    public void setQualification(String qualification) { this.qualification = qualification; }
    public String getCutoffOrScore() { return cutoffOrScore; }
    public void setCutoffOrScore(String cutoffOrScore) { this.cutoffOrScore = cutoffOrScore; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
