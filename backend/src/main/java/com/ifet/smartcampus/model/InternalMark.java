package com.ifet.smartcampus.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "internal_marks", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"student_id", "course_id"})
})
public class InternalMark {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_id", nullable = false)
    private StudentProfile student;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Column(precision = 5, scale = 2)
    private BigDecimal cia1 = BigDecimal.ZERO;

    @Column(precision = 5, scale = 2)
    private BigDecimal cia2 = BigDecimal.ZERO;

    @Column(name = "model_exam", precision = 5, scale = 2)
    private BigDecimal modelExam = BigDecimal.ZERO;

    @Column(name = "assignment_score", precision = 5, scale = 2)
    private BigDecimal assignmentScore = BigDecimal.ZERO;

    @Column(name = "max_marks", precision = 5, scale = 2)
    private BigDecimal maxMarks = new BigDecimal("100.00");

    @Column(name = "updated_by_faculty_id")
    private Long updatedByFacultyId;

    @Column(name = "updated_at")
    private Instant updatedAt = Instant.now();

    public InternalMark() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public StudentProfile getStudent() { return student; }
    public void setStudent(StudentProfile student) { this.student = student; }
    public Course getCourse() { return course; }
    public void setCourse(Course course) { this.course = course; }
    public BigDecimal getCia1() { return cia1; }
    public void setCia1(BigDecimal cia1) { this.cia1 = cia1; }
    public BigDecimal getCia2() { return cia2; }
    public void setCia2(BigDecimal cia2) { this.cia2 = cia2; }
    public BigDecimal getModelExam() { return modelExam; }
    public void setModelExam(BigDecimal modelExam) { this.modelExam = modelExam; }
    public BigDecimal getAssignmentScore() { return assignmentScore; }
    public void setAssignmentScore(BigDecimal assignmentScore) { this.assignmentScore = assignmentScore; }
    public BigDecimal getMaxMarks() { return maxMarks; }
    public void setMaxMarks(BigDecimal maxMarks) { this.maxMarks = maxMarks; }
    public Long getUpdatedByFacultyId() { return updatedByFacultyId; }
    public void setUpdatedByFacultyId(Long updatedByFacultyId) { this.updatedByFacultyId = updatedByFacultyId; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
