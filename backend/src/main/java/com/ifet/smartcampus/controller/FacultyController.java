package com.ifet.smartcampus.controller;

import com.ifet.smartcampus.model.*;
import com.ifet.smartcampus.repository.*;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/faculty")
public class FacultyController {

    private final FacultyProfileRepository facultyRepo;
    private final StudentProfileRepository studentRepo;
    private final CourseRepository courseRepo;
    private final AttendanceRecordRepository attendanceRepo;
    private final InternalMarkRepository markRepo;
    private final AssignmentRepository assignmentRepo;
    private final StudyMaterialRepository materialRepo;
    private final NoticeRepository noticeRepo;

    public FacultyController(
            FacultyProfileRepository facultyRepo,
            StudentProfileRepository studentRepo,
            CourseRepository courseRepo,
            AttendanceRecordRepository attendanceRepo,
            InternalMarkRepository markRepo,
            AssignmentRepository assignmentRepo,
            StudyMaterialRepository materialRepo,
            NoticeRepository noticeRepo
    ) {
        this.facultyRepo = facultyRepo;
        this.studentRepo = studentRepo;
        this.courseRepo = courseRepo;
        this.attendanceRepo = attendanceRepo;
        this.markRepo = markRepo;
        this.assignmentRepo = assignmentRepo;
        this.materialRepo = materialRepo;
        this.noticeRepo = noticeRepo;
    }

    private FacultyProfile requireFaculty(Authentication auth) {
        return facultyRepo.findByUserEmailIgnoreCase(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("Faculty profile not found."));
    }

    @GetMapping("/dashboard")
    public Map<String, Object> dashboard(Authentication auth) {
        FacultyProfile faculty = requireFaculty(auth);
        List<Course> courses = courseRepo.findByFacultyId(faculty.getId());
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("profile", faculty);
        result.put("courses", courses);
        result.put("totalStudents", studentRepo.count());
        result.put("assignmentsCount", assignmentRepo.count());
        result.put("materialsCount", materialRepo.count());
        return result;
    }

    @GetMapping("/students")
    public List<StudentProfile> students(@RequestParam(required = false) String department) {
        if (department != null && !department.isBlank() && !"ALL".equalsIgnoreCase(department)) {
            return studentRepo.findByUserDepartmentCodeIgnoreCase(department);
        }
        return studentRepo.findAll();
    }

    @GetMapping("/courses")
    public List<Course> courses(Authentication auth) {
        FacultyProfile faculty = requireFaculty(auth);
        List<Course> assigned = courseRepo.findByFacultyId(faculty.getId());
        return assigned.isEmpty() ? courseRepo.findAll() : assigned;
    }

    @PostMapping("/attendance")
    public AttendanceRecord markAttendance(Authentication auth, @RequestBody Map<String, String> body) {
        FacultyProfile faculty = requireFaculty(auth);
        Long studentId = Long.parseLong(body.get("studentId"));
        Long courseId = Long.parseLong(body.get("courseId"));
        LocalDate date = LocalDate.parse(body.getOrDefault("attendanceDate", LocalDate.now().toString()));
        String status = body.getOrDefault("status", "PRESENT").toUpperCase();

        StudentProfile student = studentRepo.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found."));
        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new IllegalArgumentException("Course not found."));

        AttendanceRecord record = attendanceRepo
                .findByStudentIdAndCourseIdAndAttendanceDate(studentId, courseId, date)
                .orElseGet(AttendanceRecord::new);

        record.setStudent(student);
        record.setCourse(course);
        record.setAttendanceDate(date);
        record.setStatus(status);
        record.setMarkedByFacultyId(faculty.getId());
        record.setRemarks(body.getOrDefault("remarks", ""));
        return attendanceRepo.save(record);
    }

    @PostMapping("/marks")
    public InternalMark saveMarks(Authentication auth, @RequestBody Map<String, Object> body) {
        FacultyProfile faculty = requireFaculty(auth);
        Long studentId = Long.parseLong(body.get("studentId").toString());
        Long courseId = Long.parseLong(body.get("courseId").toString());

        StudentProfile student = studentRepo.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found."));
        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new IllegalArgumentException("Course not found."));

        InternalMark mark = markRepo.findByStudentIdAndCourseId(studentId, courseId)
                .orElseGet(InternalMark::new);

        mark.setStudent(student);
        mark.setCourse(course);
        mark.setCia1(new BigDecimal(body.getOrDefault("cia1", "0").toString()));
        mark.setCia2(new BigDecimal(body.getOrDefault("cia2", "0").toString()));
        mark.setModelExam(new BigDecimal(body.getOrDefault("modelExam", "0").toString()));
        mark.setAssignmentScore(new BigDecimal(body.getOrDefault("assignmentScore", "0").toString()));
        mark.setUpdatedByFacultyId(faculty.getId());
        mark.setUpdatedAt(Instant.now());
        return markRepo.save(mark);
    }

    @GetMapping("/assignments")
    public List<Assignment> getAssignments() {
        return assignmentRepo.findAllByOrderByDueDateAsc();
    }

    @PostMapping("/assignments")
    public Assignment createAssignment(Authentication auth, @RequestBody Map<String, String> body) {
        FacultyProfile faculty = requireFaculty(auth);
        Long courseId = Long.parseLong(body.get("courseId"));
        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new IllegalArgumentException("Course not found."));

        Assignment a = new Assignment();
        a.setCourse(course);
        a.setFaculty(faculty);
        a.setTitle(body.getOrDefault("title", "").trim());
        a.setDescription(body.getOrDefault("description", "").trim());
        a.setDueDate(LocalDate.parse(body.getOrDefault("dueDate", LocalDate.now().plusDays(7).toString())));
        a.setMaxMarks(Integer.parseInt(body.getOrDefault("maxMarks", "20")));
        return assignmentRepo.save(a);
    }

    @GetMapping("/materials")
    public List<StudyMaterial> getMaterials() {
        return materialRepo.findAllByOrderByUploadedAtDesc();
    }

    @PostMapping("/materials")
    public StudyMaterial uploadMaterial(Authentication auth, @RequestBody Map<String, String> body) {
        FacultyProfile faculty = requireFaculty(auth);
        Long courseId = Long.parseLong(body.get("courseId"));
        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new IllegalArgumentException("Course not found."));

        StudyMaterial sm = new StudyMaterial();
        sm.setCourse(course);
        sm.setDepartment(course.getDepartment());
        sm.setFaculty(faculty);
        sm.setTitle(body.getOrDefault("title", "").trim());
        sm.setUnitNumber(body.getOrDefault("unitNumber", "Unit 1"));
        sm.setMaterialType(body.getOrDefault("materialType", "PDF Notes"));
        sm.setResourceUrl(body.getOrDefault("resourceUrl", "").trim());
        sm.setDescription(body.getOrDefault("description", "").trim());
        return materialRepo.save(sm);
    }

    @PostMapping("/announcements")
    public Notice postAnnouncement(Authentication auth, @RequestBody Map<String, String> body) {
        FacultyProfile faculty = requireFaculty(auth);
        Notice notice = new Notice();
        notice.setTitle(body.getOrDefault("title", "").trim());
        notice.setCategory(body.getOrDefault("category", "Academic").trim());
        notice.setTargetRole(body.getOrDefault("targetRole", "STUDENT").toUpperCase());
        notice.setContent(body.getOrDefault("content", "").trim());
        notice.setPostedBy(faculty.getUser().getFullName());
        notice.setPinned(Boolean.parseBoolean(body.getOrDefault("isPinned", "false")));
        return noticeRepo.save(notice);
    }

    @GetMapping("/reports")
    public List<Map<String, Object>> performanceReports() {
        List<StudentProfile> students = studentRepo.findAll();
        List<Map<String, Object>> report = new ArrayList<>();
        for (StudentProfile s : students) {
            List<InternalMark> marks = markRepo.findByStudentId(s.getId());
            Map<String, Object> row = new LinkedHashMap<>();
            row.put("studentId", s.getId());
            row.put("registerNumber", s.getRegisterNumber());
            row.put("fullName", s.getUser().getFullName());
            row.put("department", s.getUser().getDepartment() != null ? s.getUser().getDepartment().getCode() : "N/A");
            row.put("semester", s.getSemester());
            row.put("cgpa", s.getCgpa());
            row.put("attendancePercentage", s.getAttendancePercentage());
            row.put("coursesEvaluated", marks.size());
            report.add(row);
        }
        return report;
    }
}
