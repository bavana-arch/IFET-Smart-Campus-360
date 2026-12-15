package com.ifet.smartcampus.controller;

import com.ifet.smartcampus.model.*;
import com.ifet.smartcampus.repository.*;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/public")
public class PublicController {

    private final DepartmentRepository departmentRepo;
    private final NoticeRepository noticeRepo;
    private final CampusEventRepository eventRepo;
    private final EventRegistrationRepository eventRegistrationRepo;
    private final AdmissionEnquiryRepository admissionRepo;
    private final PlacementDriveRepository placementRepo;
    private final DigitalLibraryResourceRepository libraryRepo;
    private final AlumniProfileRepository alumniRepo;
    private final LostFoundItemRepository lostFoundRepo;
    private final GrievanceRepository grievanceRepo;

    public PublicController(
            DepartmentRepository departmentRepo,
            NoticeRepository noticeRepo,
            CampusEventRepository eventRepo,
            EventRegistrationRepository eventRegistrationRepo,
            AdmissionEnquiryRepository admissionRepo,
            PlacementDriveRepository placementRepo,
            DigitalLibraryResourceRepository libraryRepo,
            AlumniProfileRepository alumniRepo,
            LostFoundItemRepository lostFoundRepo,
            GrievanceRepository grievanceRepo
    ) {
        this.departmentRepo = departmentRepo;
        this.noticeRepo = noticeRepo;
        this.eventRepo = eventRepo;
        this.eventRegistrationRepo = eventRegistrationRepo;
        this.admissionRepo = admissionRepo;
        this.placementRepo = placementRepo;
        this.libraryRepo = libraryRepo;
        this.alumniRepo = alumniRepo;
        this.lostFoundRepo = lostFoundRepo;
        this.grievanceRepo = grievanceRepo;
    }

    @GetMapping("/departments")
    public List<Department> getDepartments() {
        return departmentRepo.findAll();
    }

    @GetMapping("/notices")
    public List<Notice> getNotices() {
        return noticeRepo.findAllByOrderByIsPinnedDescPublishedAtDesc();
    }

    @GetMapping("/events")
    public List<CampusEvent> getEvents() {
        return eventRepo.findAllByOrderByEventDateAsc();
    }

    @PostMapping("/events/{id}/register")
    public Map<String, Object> registerForEvent(@PathVariable Long id, @RequestBody Map<String, String> body) {
        CampusEvent event = eventRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Event not found."));
        if (!event.isRegistrationOpen()) {
            throw new IllegalArgumentException("Registration for this event is closed.");
        }
        String name = body.getOrDefault("participantName", "").trim();
        String email = body.getOrDefault("participantEmail", "").trim();
        String dept = body.getOrDefault("departmentCode", "CSE").trim();
        if (name.isEmpty() || email.isEmpty()) {
            throw new IllegalArgumentException("Participant name and email are required.");
        }
        if (eventRegistrationRepo.findByEventIdAndParticipantEmailIgnoreCase(id, email).isPresent()) {
            throw new IllegalArgumentException("This email is already registered for the event.");
        }
        EventRegistration reg = new EventRegistration();
        reg.setEvent(event);
        reg.setParticipantName(name);
        reg.setParticipantEmail(email);
        reg.setDepartmentCode(dept);
        EventRegistration saved = eventRegistrationRepo.save(reg);
        return Map.of("message", "Successfully registered for " + event.getTitle(), "registrationId", saved.getId());
    }

    @PostMapping("/admissions")
    public Map<String, Object> submitAdmissionEnquiry(@RequestBody Map<String, String> body) {
        String name = body.getOrDefault("applicantName", "").trim();
        String email = body.getOrDefault("email", "").trim();
        String phone = body.getOrDefault("phone", "").trim();
        String dept = body.getOrDefault("preferredDepartment", "").trim();
        String qual = body.getOrDefault("qualification", "").trim();
        if (name.isEmpty() || email.isEmpty() || phone.isEmpty() || dept.isEmpty() || qual.isEmpty()) {
            throw new IllegalArgumentException("All mandatory admission enquiry fields must be filled.");
        }
        AdmissionEnquiry enq = new AdmissionEnquiry();
        enq.setApplicantName(name);
        enq.setEmail(email);
        enq.setPhone(phone);
        enq.setPreferredDepartment(dept);
        enq.setQualification(qual);
        enq.setCutoffOrScore(body.getOrDefault("cutoffOrScore", ""));
        enq.setMessage(body.getOrDefault("message", ""));
        AdmissionEnquiry saved = admissionRepo.save(enq);
        return Map.of("message", "Admission enquiry submitted successfully.", "enquiryId", saved.getId());
    }

    @GetMapping("/placements")
    public List<PlacementDrive> getPlacements(@RequestParam(required = false) Boolean internship) {
        if (internship != null) {
            return placementRepo.findByIsInternshipOrderByDriveDateAsc(internship);
        }
        return placementRepo.findAll();
    }

    @GetMapping("/library")
    public List<DigitalLibraryResource> getLibrary(@RequestParam(required = false) String department) {
        if (department != null && !department.isBlank() && !"ALL".equalsIgnoreCase(department)) {
            return libraryRepo.findByDepartmentCodeIgnoreCase(department);
        }
        return libraryRepo.findAll();
    }

    @GetMapping("/alumni")
    public List<AlumniProfile> getAlumni() {
        return alumniRepo.findAllByOrderByGraduationYearDesc();
    }

    @GetMapping("/lost-found")
    public List<LostFoundItem> getLostFound() {
        return lostFoundRepo.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping("/lost-found")
    public LostFoundItem reportLostFound(@RequestBody Map<String, String> body) {
        String itemName = body.getOrDefault("itemName", "").trim();
        String itemType = body.getOrDefault("itemType", "LOST").trim().toUpperCase();
        String location = body.getOrDefault("location", "").trim();
        String contact = body.getOrDefault("contactInfo", "").trim();
        if (itemName.isEmpty() || location.isEmpty() || contact.isEmpty()) {
            throw new IllegalArgumentException("Item name, location, and contact info are required.");
        }
        LostFoundItem item = new LostFoundItem();
        item.setItemName(itemName);
        item.setItemType("FOUND".equals(itemType) ? "FOUND" : "LOST");
        item.setLocation(location);
        item.setReportedDate(LocalDate.now());
        item.setContactInfo(contact);
        item.setDescription(body.getOrDefault("description", ""));
        return lostFoundRepo.save(item);
    }

    @PostMapping("/grievances")
    public Map<String, Object> submitGrievance(@RequestBody Map<String, String> body) {
        String name = body.getOrDefault("reporterName", "").trim();
        String email = body.getOrDefault("reporterEmail", "").trim();
        String category = body.getOrDefault("category", "Academic").trim();
        String subject = body.getOrDefault("subject", "").trim();
        String desc = body.getOrDefault("description", "").trim();
        if (name.isEmpty() || email.isEmpty() || subject.isEmpty() || desc.isEmpty()) {
            throw new IllegalArgumentException("Name, email, subject, and description are required.");
        }
        Grievance g = new Grievance();
        g.setReporterName(name);
        g.setReporterEmail(email);
        g.setCategory(category);
        g.setSubject(subject);
        g.setDescription(desc);
        Grievance saved = grievanceRepo.save(g);
        return Map.of("message", "Grievance submitted securely.", "ticketId", saved.getId(), "status", saved.getStatus());
    }

    @GetMapping("/grievances")
    public List<Grievance> lookupGrievances(@RequestParam String email) {
        return grievanceRepo.findByReporterEmailIgnoreCaseOrderByCreatedAtDesc(email);
    }

    @GetMapping("/faq")
    public List<Map<String, String>> getVerifiedFaq() {
        return List.of(
            Map.of(
                "question", "What is the TNEA Counselling Code for IFET College of Engineering?",
                "answer", "The official TNEA Counselling Code for IFET College of Engineering (Autonomous), Villupuram is 1408."
            ),
            Map.of(
                "question", "Is IFET College of Engineering Autonomous and accredited?",
                "answer", "Yes. IFET College of Engineering is granted Autonomous status by UGC, affiliated to Anna University, NAAC Accredited, and has NBA Accredited UG programs (CSE, ECE, EEE)."
            ),
            Map.of(
                "question", "Which engineering and management programs are offered?",
                "answer", "UG programs include B.E./B.Tech in CSE (with Cyber Security specialization), AI & DS, AI & ML, IT, ECE, EEE, Mechanical, and Civil Engineering, alongside Science & Humanities and M.B.A."
            ),
            Map.of(
                "question", "Where is the campus located and how can admissions be contacted?",
                "answer", "IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District, Tamil Nadu - 605108. Phone: +91 94421 79456 / +91 94421 85456. Email: college@ifet.ac.in."
            )
        );
    }
}
