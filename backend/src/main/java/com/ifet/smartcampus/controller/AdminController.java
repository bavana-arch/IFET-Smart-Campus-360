package com.ifet.smartcampus.controller;

import com.ifet.smartcampus.model.*;
import com.ifet.smartcampus.repository.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserRepository userRepo;
    private final StudentProfileRepository studentRepo;
    private final FacultyProfileRepository facultyRepo;
    private final DepartmentRepository departmentRepo;
    private final AdmissionEnquiryRepository admissionRepo;
    private final FeeRecordRepository feeRepo;
    private final CampusEventRepository eventRepo;
    private final NoticeRepository noticeRepo;
    private final GrievanceRepository grievanceRepo;
    private final PasswordEncoder passwordEncoder;

    public AdminController(
            UserRepository userRepo,
            StudentProfileRepository studentRepo,
            FacultyProfileRepository facultyRepo,
            DepartmentRepository departmentRepo,
            AdmissionEnquiryRepository admissionRepo,
            FeeRecordRepository feeRepo,
            CampusEventRepository eventRepo,
            NoticeRepository noticeRepo,
            GrievanceRepository grievanceRepo,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepo = userRepo;
        this.studentRepo = studentRepo;
        this.facultyRepo = facultyRepo;
        this.departmentRepo = departmentRepo;
        this.admissionRepo = admissionRepo;
        this.feeRepo = feeRepo;
        this.eventRepo = eventRepo;
        this.noticeRepo = noticeRepo;
        this.grievanceRepo = grievanceRepo;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping("/analytics")
    public Map<String, Object> analytics() {
        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("totalStudents", studentRepo.count());
        stats.put("totalFaculty", facultyRepo.count());
        stats.put("totalDepartments", departmentRepo.count());
        stats.put("pendingAdmissions", admissionRepo.findAllByOrderByCreatedAtDesc().stream()
                .filter(a -> "NEW".equals(a.getStatus())).count());
        stats.put("totalEvents", eventRepo.count());
        stats.put("totalNotices", noticeRepo.count());
        stats.put("openGrievances", grievanceRepo.findAllByOrderByCreatedAtDesc().stream()
                .filter(g -> !"RESOLVED".equals(g.getStatus())).count());
        return stats;
    }

    @GetMapping("/students")
    public List<StudentProfile> listStudents() {
        return studentRepo.findAll();
    }

    @PostMapping("/students")
    public StudentProfile createStudent(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        String fullName = body.getOrDefault("fullName", "").trim();
        String regNo = body.getOrDefault("registerNumber", "").trim();
        String deptCode = body.getOrDefault("departmentCode", "CSE").trim();
        if (email.isEmpty() || fullName.isEmpty() || regNo.isEmpty()) {
            throw new IllegalArgumentException("Email, full name, and register number are required.");
        }

        Department dept = departmentRepo.findByCodeIgnoreCase(deptCode)
                .orElseThrow(() -> new IllegalArgumentException("Department not found: " + deptCode));

        User user = new User();
        user.setEmail(email);
        user.setFullName(fullName);
        user.setPasswordHash(passwordEncoder.encode(body.getOrDefault("password", "Ifet@2026")));
        user.setRole(Role.STUDENT);
        user.setPhone(body.getOrDefault("phone", ""));
        user.setDepartment(dept);
        User savedUser = userRepo.save(user);

        StudentProfile s = new StudentProfile();
        s.setUser(savedUser);
        s.setRegisterNumber(regNo);
        s.setRollNumber(body.getOrDefault("rollNumber", regNo));
        s.setBatchYear(body.getOrDefault("batchYear", "2024-2028"));
        s.setSemester(Integer.parseInt(body.getOrDefault("semester", "1")));
        s.setSection(body.getOrDefault("section", "A"));
        s.setCgpa(new BigDecimal(body.getOrDefault("cgpa", "0.00")));
        s.setAttendancePercentage(new BigDecimal(body.getOrDefault("attendancePercentage", "100.00")));
        return studentRepo.save(s);
    }

    @GetMapping("/faculty")
    public List<FacultyProfile> listFaculty() {
        return facultyRepo.findAll();
    }

    @PostMapping("/faculty")
    public FacultyProfile createFaculty(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        String fullName = body.getOrDefault("fullName", "").trim();
        String empCode = body.getOrDefault("employeeCode", "").trim();
        String deptCode = body.getOrDefault("departmentCode", "CSE").trim();
        if (email.isEmpty() || fullName.isEmpty() || empCode.isEmpty()) {
            throw new IllegalArgumentException("Email, full name, and employee code are required.");
        }

        Department dept = departmentRepo.findByCodeIgnoreCase(deptCode)
                .orElseThrow(() -> new IllegalArgumentException("Department not found: " + deptCode));

        User user = new User();
        user.setEmail(email);
        user.setFullName(fullName);
        user.setPasswordHash(passwordEncoder.encode(body.getOrDefault("password", "Ifet@2026")));
        user.setRole(Role.FACULTY);
        user.setPhone(body.getOrDefault("phone", ""));
        user.setDepartment(dept);
        User savedUser = userRepo.save(user);

        FacultyProfile fp = new FacultyProfile();
        fp.setUser(savedUser);
        fp.setEmployeeCode(empCode);
        fp.setDesignation(body.getOrDefault("designation", "Assistant Professor"));
        fp.setQualification(body.getOrDefault("qualification", "M.E."));
        fp.setSpecialization(body.getOrDefault("specialization", ""));
        fp.setCabinNumber(body.getOrDefault("cabinNumber", ""));
        return facultyRepo.save(fp);
    }

    @GetMapping("/departments")
    public List<Department> listDepartments() {
        return departmentRepo.findAll();
    }

    @PostMapping("/departments")
    public Department saveDepartment(@RequestBody Department dept) {
        return departmentRepo.save(dept);
    }

    @GetMapping("/admissions")
    public List<AdmissionEnquiry> listAdmissions() {
        return admissionRepo.findAllByOrderByCreatedAtDesc();
    }

    @PatchMapping("/admissions/{id}/status")
    public AdmissionEnquiry updateAdmissionStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        AdmissionEnquiry enq = admissionRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Enquiry not found."));
        enq.setStatus(body.getOrDefault("status", "REVIEWED").toUpperCase());
        return admissionRepo.save(enq);
    }

    @GetMapping("/fees")
    public List<FeeRecord> listFees() {
        return feeRepo.findAll();
    }

    @PostMapping("/fees")
    public FeeRecord createOrUpdateFee(@RequestBody Map<String, String> body) {
        Long studentId = Long.parseLong(body.get("studentId"));
        StudentProfile student = studentRepo.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found."));
        FeeRecord fr = new FeeRecord();
        fr.setStudent(student);
        fr.setAcademicYear(body.getOrDefault("academicYear", "2025-2026"));
        fr.setSemester(Integer.parseInt(body.getOrDefault("semester", "5")));
        fr.setTuitionFee(new BigDecimal(body.getOrDefault("tuitionFee", "42500")));
        fr.setExamFee(new BigDecimal(body.getOrDefault("examFee", "2500")));
        fr.setTransportHostelFee(new BigDecimal(body.getOrDefault("transportHostelFee", "0")));
        fr.setPaidAmount(new BigDecimal(body.getOrDefault("paidAmount", "0")));
        fr.setStatus(body.getOrDefault("status", "PENDING").toUpperCase());
        fr.setDueDate(LocalDate.now().plusDays(30));
        fr.setReceiptNumber(body.getOrDefault("receiptNumber", ""));
        return feeRepo.save(fr);
    }

    @GetMapping("/events")
    public List<CampusEvent> listEvents() {
        return eventRepo.findAllByOrderByEventDateAsc();
    }

    @PostMapping("/events")
    public CampusEvent createEvent(@RequestBody Map<String, String> body) {
        CampusEvent evt = new CampusEvent();
        evt.setTitle(body.getOrDefault("title", "").trim());
        evt.setCategory(body.getOrDefault("category", "Technical").trim());
        evt.setEventDate(LocalDate.parse(body.getOrDefault("eventDate", LocalDate.now().plusDays(14).toString())));
        evt.setVenue(body.getOrDefault("venue", "IFET Auditorium").trim());
        evt.setOrganizer(body.getOrDefault("organizer", "IFET Campus").trim());
        evt.setDescription(body.getOrDefault("description", "").trim());
        evt.setRegistrationOpen(true);
        return eventRepo.save(evt);
    }

    @GetMapping("/notices")
    public List<Notice> listNotices() {
        return noticeRepo.findAllByOrderByIsPinnedDescPublishedAtDesc();
    }

    @PostMapping("/notices")
    public Notice createNotice(@RequestBody Map<String, String> body) {
        Notice n = new Notice();
        n.setTitle(body.getOrDefault("title", "").trim());
        n.setCategory(body.getOrDefault("category", "General").trim());
        n.setTargetRole(body.getOrDefault("targetRole", "ALL").toUpperCase());
        n.setContent(body.getOrDefault("content", "").trim());
        n.setPostedBy(body.getOrDefault("postedBy", "Principal / Admin Office").trim());
        n.setPinned(Boolean.parseBoolean(body.getOrDefault("isPinned", "false")));
        return noticeRepo.save(n);
    }

    @GetMapping("/grievances")
    public List<Grievance> listGrievances() {
        return grievanceRepo.findAllByOrderByCreatedAtDesc();
    }

    @PatchMapping("/grievances/{id}")
    public Grievance updateGrievance(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Grievance g = grievanceRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Grievance not found."));
        if (body.containsKey("status")) {
            g.setStatus(body.get("status").toUpperCase());
        }
        if (body.containsKey("adminRemarks")) {
            g.setAdminRemarks(body.get("adminRemarks"));
        }
        return grievanceRepo.save(g);
    }
}
