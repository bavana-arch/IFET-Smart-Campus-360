package com.ifet.smartcampus.controller;

import com.ifet.smartcampus.model.*;
import com.ifet.smartcampus.repository.*;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.*;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    private final StudentProfileRepository studentRepo;
    private final AttendanceRecordRepository attendanceRepo;
    private final InternalMarkRepository markRepo;
    private final ExamResultRepository resultRepo;
    private final TimetableSlotRepository timetableRepo;
    private final AssignmentRepository assignmentRepo;
    private final AssignmentSubmissionRepository submissionRepo;
    private final StudyMaterialRepository materialRepo;
    private final FeeRecordRepository feeRepo;
    private final CampusEventRepository eventRepo;
    private final EventRegistrationRepository eventRegRepo;
    private final PlacementDriveRepository placementRepo;
    private final NoticeRepository noticeRepo;

    public StudentController(
            StudentProfileRepository studentRepo,
            AttendanceRecordRepository attendanceRepo,
            InternalMarkRepository markRepo,
            ExamResultRepository resultRepo,
            TimetableSlotRepository timetableRepo,
            AssignmentRepository assignmentRepo,
            AssignmentSubmissionRepository submissionRepo,
            StudyMaterialRepository materialRepo,
            FeeRecordRepository feeRepo,
            CampusEventRepository eventRepo,
            EventRegistrationRepository eventRegRepo,
            PlacementDriveRepository placementRepo,
            NoticeRepository noticeRepo
    ) {
        this.studentRepo = studentRepo;
        this.attendanceRepo = attendanceRepo;
        this.markRepo = markRepo;
        this.resultRepo = resultRepo;
        this.timetableRepo = timetableRepo;
        this.assignmentRepo = assignmentRepo;
        this.submissionRepo = submissionRepo;
        this.materialRepo = materialRepo;
        this.feeRepo = feeRepo;
        this.eventRepo = eventRepo;
        this.eventRegRepo = eventRegRepo;
        this.placementRepo = placementRepo;
        this.noticeRepo = noticeRepo;
    }

    private StudentProfile requireStudent(Authentication auth) {
        return studentRepo.findByUserEmailIgnoreCase(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("Student profile not found."));
    }

    @GetMapping("/dashboard")
    public Map<String, Object> dashboard(Authentication auth) {
        StudentProfile student = requireStudent(auth);
        List<AttendanceRecord> attendance = attendanceRepo.findByStudentIdOrderByAttendanceDateDesc(student.getId());
        List<InternalMark> marks = markRepo.findByStudentId(student.getId());
        List<ExamResult> results = resultRepo.findByStudentIdOrderBySemesterDescCourseCodeAsc(student.getId());
        List<FeeRecord> fees = feeRepo.findByStudentIdOrderBySemesterDesc(student.getId());
        List<Notice> notices = noticeRepo.findAllByOrderByIsPinnedDescPublishedAtDesc();

        BigDecimal pendingFee = fees.stream()
                .map(f -> f.getTuitionFee().add(f.getExamFee()).add(f.getTransportHostelFee()).subtract(f.getPaidAmount()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("profile", student);
        payload.put("attendanceCount", attendance.size());
        payload.put("marksCount", marks.size());
        payload.put("resultsCount", results.size());
        payload.put("pendingFeeAmount", pendingFee);
        payload.put("recentNotices", notices.stream().limit(4).toList());
        payload.put("registeredEvents", eventRegRepo.findByParticipantEmailIgnoreCase(auth.getName()));
        return payload;
    }

    @GetMapping("/profile")
    public StudentProfile profile(Authentication auth) {
        return requireStudent(auth);
    }

    @GetMapping("/attendance")
    public List<AttendanceRecord> attendance(Authentication auth) {
        return attendanceRepo.findByStudentIdOrderByAttendanceDateDesc(requireStudent(auth).getId());
    }

    @GetMapping("/marks")
    public List<InternalMark> internalMarks(Authentication auth) {
        return markRepo.findByStudentId(requireStudent(auth).getId());
    }

    @GetMapping("/results")
    public List<ExamResult> examResults(Authentication auth) {
        return resultRepo.findByStudentIdOrderBySemesterDescCourseCodeAsc(requireStudent(auth).getId());
    }

    @GetMapping("/timetable")
    public List<TimetableSlot> timetable(Authentication auth) {
        StudentProfile s = requireStudent(auth);
        Long deptId = s.getUser().getDepartment() != null ? s.getUser().getDepartment().getId() : 1L;
        return timetableRepo.findByDepartmentIdAndSemesterOrderByPeriodNumberAsc(deptId, s.getSemester());
    }

    @GetMapping("/assignments")
    public List<Map<String, Object>> assignments(Authentication auth) {
        StudentProfile s = requireStudent(auth);
        Long deptId = s.getUser().getDepartment() != null ? s.getUser().getDepartment().getId() : 1L;
        List<Assignment> list = assignmentRepo.findByCourseDepartmentIdOrderByDueDateAsc(deptId);
        List<AssignmentSubmission> subs = submissionRepo.findByStudentId(s.getId());

        Map<Long, AssignmentSubmission> subByAssignment = new HashMap<>();
        for (AssignmentSubmission sub : subs) {
            subByAssignment.put(sub.getAssignment().getId(), sub);
        }

        List<Map<String, Object>> response = new ArrayList<>();
        for (Assignment a : list) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("assignment", a);
            item.put("submission", subByAssignment.get(a.getId()));
            response.add(item);
        }
        return response;
    }

    @PostMapping("/assignments/{id}/submit")
    public AssignmentSubmission submitAssignment(
            Authentication auth,
            @PathVariable Long id,
            @RequestBody Map<String, String> body
    ) {
        StudentProfile s = requireStudent(auth);
        Assignment assignment = assignmentRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Assignment not found."));

        AssignmentSubmission submission = submissionRepo
                .findByAssignmentIdAndStudentId(id, s.getId())
                .orElseGet(AssignmentSubmission::new);

        submission.setAssignment(assignment);
        submission.setStudent(s);
        submission.setSubmissionUrl(body.getOrDefault("submissionUrl", "").trim());
        submission.setNotes(body.getOrDefault("notes", "").trim());
        submission.setStatus("SUBMITTED");
        return submissionRepo.save(submission);
    }

    @GetMapping("/materials")
    public List<StudyMaterial> studyMaterials(Authentication auth) {
        StudentProfile s = requireStudent(auth);
        if (s.getUser().getDepartment() != null) {
            List<StudyMaterial> deptMaterials = materialRepo.findByDepartmentIdOrderByUploadedAtDesc(s.getUser().getDepartment().getId());
            if (!deptMaterials.isEmpty()) return deptMaterials;
        }
        return materialRepo.findAllByOrderByUploadedAtDesc();
    }

    @GetMapping("/fees")
    public List<FeeRecord> fees(Authentication auth) {
        return feeRepo.findByStudentIdOrderBySemesterDesc(requireStudent(auth).getId());
    }

    @GetMapping("/internships")
    public List<PlacementDrive> internships() {
        return placementRepo.findByIsInternshipOrderByDriveDateAsc(true);
    }

    @PostMapping("/events/{eventId}/register")
    public Map<String, Object> registerEvent(Authentication auth, @PathVariable Long eventId) {
        StudentProfile s = requireStudent(auth);
        CampusEvent event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found."));

        if (eventRegRepo.findByEventIdAndParticipantEmailIgnoreCase(eventId, s.getUser().getEmail()).isPresent()) {
            throw new IllegalArgumentException("You are already registered for this event.");
        }

        EventRegistration reg = new EventRegistration();
        reg.setEvent(event);
        reg.setUserId(s.getUser().getId());
        reg.setParticipantName(s.getUser().getFullName());
        reg.setParticipantEmail(s.getUser().getEmail());
        reg.setDepartmentCode(s.getUser().getDepartment() != null ? s.getUser().getDepartment().getCode() : "CSE");
        EventRegistration saved = eventRegRepo.save(reg);
        return Map.of("message", "Registered successfully for " + event.getTitle(), "registrationId", saved.getId());
    }
}
