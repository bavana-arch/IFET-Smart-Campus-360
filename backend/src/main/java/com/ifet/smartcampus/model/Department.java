package com.ifet.smartcampus.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "departments")
public class Department {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String code;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(nullable = false, length = 30)
    private String degree;

    @Column(nullable = false, length = 80)
    private String accreditation;

    @Column(name = "hod_name", length = 120)
    private String hodName;

    @Column(name = "intake_capacity")
    private Integer intakeCapacity = 60;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "labs_summary", columnDefinition = "TEXT")
    private String labsSummary;

    @Column(name = "created_at")
    private Instant createdAt = Instant.now();

    public Department() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDegree() { return degree; }
    public void setDegree(String degree) { this.degree = degree; }
    public String getAccreditation() { return accreditation; }
    public void setAccreditation(String accreditation) { this.accreditation = accreditation; }
    public String getHodName() { return hodName; }
    public void setHodName(String hodName) { this.hodName = hodName; }
    public Integer getIntakeCapacity() { return intakeCapacity; }
    public void setIntakeCapacity(Integer intakeCapacity) { this.intakeCapacity = intakeCapacity; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getLabsSummary() { return labsSummary; }
    public void setLabsSummary(String labsSummary) { this.labsSummary = labsSummary; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
