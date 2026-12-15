package com.ifet.smartcampus.config;

import com.ifet.smartcampus.model.*;
import com.ifet.smartcampus.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Seeds baseline verified departments plus clearly labeled sample demonstration accounts
 * and academic records on first boot so all Student, Faculty, and Admin portals are testable immediately.
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private final DepartmentRepository departmentRepo;
    private final UserRepository userRepo;
    private final StudentProfileRepository studentRepo;
    private final FacultyProfileRepository facultyRepo;
    private final CourseRepository courseRepo;
    private final AttendanceRecordRepository attendanceRepo;
    private final InternalMarkRepository markRepo;
    private final ExamResultRepository resultRepo;
    private final TimetableSlotRepository timetableRepo;
    private final AssignmentRepository assignmentRepo;
    private final StudyMaterialRepository materialRepo;
    private final FeeRecordRepository feeRepo;
    private final NoticeRepository noticeRepo;
    private final CampusEventRepository eventRepo;
    private final PlacementDriveRepository placementRepo;
    private final DigitalLibraryResourceRepository libraryRepo;
    private final AlumniProfileRepository alumniRepo;
    private final LostFoundItemRepository lostFoundRepo;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(
            DepartmentRepository departmentRepo,
            UserRepository userRepo,
            StudentProfileRepository studentRepo,
            FacultyProfileRepository facultyRepo,
            CourseRepository courseRepo,
            AttendanceRecordRepository attendanceRepo,
            InternalMarkRepository markRepo,
            ExamResultRepository resultRepo,
            TimetableSlotRepository timetableRepo,
            AssignmentRepository assignmentRepo,
            StudyMaterialRepository materialRepo,
            FeeRecordRepository feeRepo,
            NoticeRepository noticeRepo,
            CampusEventRepository eventRepo,
            PlacementDriveRepository placementRepo,
            DigitalLibraryResourceRepository libraryRepo,
            AlumniProfileRepository alumniRepo,
            LostFoundItemRepository lostFoundRepo,
            PasswordEncoder passwordEncoder
    ) {
        this.departmentRepo = departmentRepo;
        this.userRepo = userRepo;
        this.studentRepo = studentRepo;
        this.facultyRepo = facultyRepo;
        this.courseRepo = courseRepo;
        this.attendanceRepo = attendanceRepo;
        this.markRepo = markRepo;
        this.resultRepo = resultRepo;
        this.timetableRepo = timetableRepo;
        this.assignmentRepo = assignmentRepo;
        this.materialRepo = materialRepo;
        this.feeRepo = feeRepo;
        this.noticeRepo = noticeRepo;
        this.eventRepo = eventRepo;
        this.placementRepo = placementRepo;
        this.libraryRepo = libraryRepo;
        this.alumniRepo = alumniRepo;
        this.lostFoundRepo = lostFoundRepo;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedDepartments();
        if (userRepo.count() == 0) {
            seedUsersAndAcademicData();
        }
        if (noticeRepo.count() == 0) {
            seedPublicCampusCatalog();
        }
    }

    private void seedDepartments() {
        if (departmentRepo.count() > 0) return;
        List<String[]> depts = List.of(
            new String[]{"CSE", "Computer Science and Engineering", "B.E.", "NBA Accredited", "Sample HOD (CSE)", "120", "Algorithms, Cloud Systems, Distributed Computing & Cyber Security Specialization.", "High-Performance Computing Lab, Cyber Security Lab"},
            new String[]{"AI & DS", "Artificial Intelligence and Data Science", "B.Tech.", "Autonomous Curriculum", "Sample HOD (AI & DS)", "60", "Statistical Learning, Big Data Analytics, NLP & Generative AI Foundations.", "AI Innovation Lab, Data Engineering Lab"},
            new String[]{"AI & ML", "Artificial Intelligence and Machine Learning", "B.E.", "Autonomous Curriculum", "Sample HOD (AI & ML)", "60", "Deep Learning, Computer Vision, Neural Architectures & Intelligent Systems.", "GPU Compute & Deep Learning Lab"},
            new String[]{"IT", "Information Technology", "B.Tech.", "Autonomous Curriculum", "Sample HOD (IT)", "60", "Enterprise Web Engineering, DevOps, Database Systems & Network Security.", "Enterprise Software Lab, Network Security Lab"},
            new String[]{"ECE", "Electronics and Communication Engineering", "B.E.", "NBA Accredited", "Sample HOD (ECE)", "120", "VLSI Design, Embedded Systems, IoT Connectivity & Signal Processing.", "VLSI Lab, Embedded & IoT Systems Lab"},
            new String[]{"EEE", "Electrical and Electronics Engineering", "B.E.", "NBA Accredited", "Sample HOD (EEE)", "60", "Power Systems, Smart Grids, Electric Vehicles & Industrial Automation.", "Power Electronics Lab, Smart Grid Simulation Lab"},
            new String[]{"MECH", "Mechanical Engineering", "B.E.", "Autonomous Curriculum", "Sample HOD (MECH)", "60", "CAD/CAM, Robotics, Thermal Engineering & Smart Manufacturing.", "CAD/CAM & CNC Lab, Thermal Lab"},
            new String[]{"CIVIL", "Civil Engineering", "B.E.", "Autonomous Curriculum", "Sample HOD (CIVIL)", "60", "Structural Engineering, Sustainable Materials & Geospatial Surveying.", "Structural Testing Lab, Geospatial Lab"},
            new String[]{"S&H", "Science and Humanities", "Foundation", "Core Department", "Sample HOD (S&H)", "0", "Applied Mathematics, Physics, Chemistry & Professional Communication.", "Applied Sciences & Communication Labs"},
            new String[]{"MBA", "Management Studies", "M.B.A.", "PG Program", "Sample HOD (MBA)", "60", "Business Analytics, Finance, Operations, HR & Technology Leadership.", "Business Analytics Lab, Executive Seminar Hall"}
        );
        for (String[] row : depts) {
            Department d = new Department();
            d.setCode(row[0]);
            d.setName(row[1]);
            d.setDegree(row[2]);
            d.setAccreditation(row[3]);
            d.setHodName(row[4]);
            d.setIntakeCapacity(Integer.parseInt(row[5]));
            d.setDescription(row[6]);
            d.setLabsSummary(row[7]);
            departmentRepo.save(d);
        }
    }

    private void seedUsersAndAcademicData() {
        Department cse = departmentRepo.findByCodeIgnoreCase("CSE").orElseThrow();
        Department aids = departmentRepo.findByCodeIgnoreCase("AI & DS").orElse(cse);
        String defaultHash = passwordEncoder.encode("Ifet@2026");

        // 1. Sample Admin
        User adminUser = new User();
        adminUser.setEmail("admin.demo@ifet.ac.in");
        adminUser.setPasswordHash(defaultHash);
        adminUser.setFullName("Campus Administrator (Sample)");
        adminUser.setRole(Role.ADMIN);
        adminUser.setPhone("+91 94421 79456");
        adminUser.setDepartment(cse);
        userRepo.save(adminUser);

        // 2. Sample Faculty
        User facultyUser = new User();
        facultyUser.setEmail("faculty.demo@ifet.ac.in");
        facultyUser.setPasswordHash(defaultHash);
        facultyUser.setFullName("Prof. S. Sample Faculty");
        facultyUser.setRole(Role.FACULTY);
        facultyUser.setPhone("+91 90000 11002");
        facultyUser.setDepartment(cse);
        userRepo.save(facultyUser);

        FacultyProfile faculty = new FacultyProfile();
        faculty.setUser(facultyUser);
        faculty.setEmployeeCode("IFET-FAC-101");
        faculty.setDesignation("Assistant Professor (Sample)");
        faculty.setQualification("M.E., Ph.D. (Pursuing)");
        faculty.setSpecialization("Distributed Systems & Applied AI");
        faculty.setCabinNumber("Block A - 204");
        facultyRepo.save(faculty);

        // 3. Sample Student 1
        User studentUser = new User();
        studentUser.setEmail("student.demo@ifet.ac.in");
        studentUser.setPasswordHash(defaultHash);
        studentUser.setFullName("K. Arun Kumar (Sample Student)");
        studentUser.setRole(Role.STUDENT);
        studentUser.setPhone("+91 90000 11001");
        studentUser.setDepartment(cse);
        userRepo.save(studentUser);

        StudentProfile student = new StudentProfile();
        student.setUser(studentUser);
        student.setRegisterNumber("140823104001");
        student.setRollNumber("23CSE001");
        student.setBatchYear("2023-2027");
        student.setSemester(5);
        student.setSection("A");
        student.setCgpa(new BigDecimal("8.42"));
        student.setAttendancePercentage(new BigDecimal("88.50"));
        student.setBloodGroup("O+");
        student.setGuardianName("Sample Guardian");
        student.setGuardianPhone("+91 90000 11099");
        student.setHostelDayScholar("Day Scholar");
        student.setBusRoute("Villupuram Town Route - 04");
        studentRepo.save(student);

        // Second Sample Student for Faculty roster
        User studentUser2 = new User();
        studentUser2.setEmail("priya.demo@ifet.ac.in");
        studentUser2.setPasswordHash(defaultHash);
        studentUser2.setFullName("R. Priya Dharshini (Sample Student)");
        studentUser2.setRole(Role.STUDENT);
        studentUser2.setPhone("+91 90000 11003");
        studentUser2.setDepartment(aids);
        userRepo.save(studentUser2);

        StudentProfile student2 = new StudentProfile();
        student2.setUser(studentUser2);
        student2.setRegisterNumber("140823243002");
        student2.setRollNumber("23AIDS002");
        student2.setBatchYear("2023-2027");
        student2.setSemester(5);
        student2.setSection("A");
        student2.setCgpa(new BigDecimal("8.91"));
        student2.setAttendancePercentage(new BigDecimal("92.00"));
        student2.setBloodGroup("A+");
        student2.setGuardianName("Sample Guardian 2");
        student2.setGuardianPhone("+91 90000 11098");
        student2.setHostelDayScholar("Hosteller");
        studentRepo.save(student2);

        // Courses
        Course c1 = new Course();
        c1.setCourseCode("CS3501");
        c1.setCourseTitle("Compiler Design & System Software");
        c1.setDepartment(cse);
        c1.setSemester(5);
        c1.setCredits(4);
        c1.setFaculty(faculty);
        courseRepo.save(c1);

        Course c2 = new Course();
        c2.setCourseCode("CS3551");
        c2.setCourseTitle("Distributed Cloud Computing");
        c2.setDepartment(cse);
        c2.setSemester(5);
        c2.setCredits(3);
        c2.setFaculty(faculty);
        courseRepo.save(c2);

        Course c3 = new Course();
        c3.setCourseCode("AI3502");
        c3.setCourseTitle("Machine Learning & Neural Networks");
        c3.setDepartment(cse);
        c3.setSemester(5);
        c3.setCredits(4);
        c3.setFaculty(faculty);
        courseRepo.save(c3);

        // Sample Attendance
        for (int i = 1; i <= 5; i++) {
            AttendanceRecord ar = new AttendanceRecord();
            ar.setStudent(student);
            ar.setCourse(i % 2 == 0 ? c2 : c1);
            ar.setAttendanceDate(LocalDate.now().minusDays(i));
            ar.setStatus(i == 4 ? "ABSENT" : "PRESENT");
            ar.setMarkedByFacultyId(faculty.getId());
            ar.setRemarks("Sample attendance entry");
            attendanceRepo.save(ar);
        }

        // Sample Internal Marks
        InternalMark m1 = new InternalMark();
        m1.setStudent(student);
        m1.setCourse(c1);
        m1.setCia1(new BigDecimal("42.00"));
        m1.setCia2(new BigDecimal("45.00"));
        m1.setModelExam(new BigDecimal("82.00"));
        m1.setAssignmentScore(new BigDecimal("18.00"));
        markRepo.save(m1);

        InternalMark m2 = new InternalMark();
        m2.setStudent(student);
        m2.setCourse(c2);
        m2.setCia1(new BigDecimal("39.00"));
        m2.setCia2(new BigDecimal("41.00"));
        m2.setModelExam(new BigDecimal("76.00"));
        m2.setAssignmentScore(new BigDecimal("19.00"));
        markRepo.save(m2);

        InternalMark m3 = new InternalMark();
        m3.setStudent(student);
        m3.setCourse(c3);
        m3.setCia1(new BigDecimal("46.00"));
        m3.setCia2(new BigDecimal("47.00"));
        m3.setModelExam(new BigDecimal("88.00"));
        m3.setAssignmentScore(new BigDecimal("20.00"));
        markRepo.save(m3);

        // Sample Exam Results
        ExamResult r1 = new ExamResult();
        r1.setStudent(student);
        r1.setSemester(4);
        r1.setCourseCode("CS3401");
        r1.setCourseTitle("Algorithms & Complexity");
        r1.setGrade("A+");
        r1.setGradePoints(9);
        r1.setCredits(4);
        resultRepo.save(r1);

        ExamResult r2 = new ExamResult();
        r2.setStudent(student);
        r2.setSemester(4);
        r2.setCourseCode("CS3452");
        r2.setCourseTitle("Database Management Systems");
        r2.setGrade("O");
        r2.setGradePoints(10);
        r2.setCredits(4);
        resultRepo.save(r2);

        // Sample Timetable
        String[][] slots = {
            {"Monday", "1", "09:00 - 09:50", "CS3501", "Compiler Design & System Software", "LH-301"},
            {"Monday", "2", "09:50 - 10:40", "CS3551", "Distributed Cloud Computing", "LH-301"},
            {"Tuesday", "1", "09:00 - 09:50", "AI3502", "Machine Learning & Neural Networks", "AI-Lab-1"},
            {"Wednesday", "2", "09:50 - 10:40", "CS3501", "Compiler Design & System Software", "LH-301"},
            {"Thursday", "3", "11:00 - 11:50", "CS3551", "Distributed Cloud Computing", "Cloud-Studio"},
            {"Friday", "1", "09:00 - 09:50", "AI3502", "Machine Learning & Neural Networks", "LH-301"}
        };
        for (String[] s : slots) {
            TimetableSlot slot = new TimetableSlot();
            slot.setDepartment(cse);
            slot.setSemester(5);
            slot.setDayOfWeek(s[0]);
            slot.setPeriodNumber(Integer.parseInt(s[1]));
            slot.setTimeSlot(s[2]);
            slot.setCourseCode(s[3]);
            slot.setCourseTitle(s[4]);
            slot.setFacultyName(facultyUser.getFullName());
            slot.setRoomNumber(s[5]);
            timetableRepo.save(slot);
        }

        // Sample Assignments
        Assignment a1 = new Assignment();
        a1.setCourse(c1);
        a1.setFaculty(faculty);
        a1.setTitle("Lexical Analyzer Implementation (Sample Assignment)");
        a1.setDescription("Implement a token scanner in Java or C for arithmetic and conditional expressions.");
        a1.setDueDate(LocalDate.now().plusDays(7));
        a1.setMaxMarks(20);
        assignmentRepo.save(a1);

        Assignment a2 = new Assignment();
        a2.setCourse(c3);
        a2.setFaculty(faculty);
        a2.setTitle("Gradient Descent & Regularization Lab Report");
        a2.setDescription("Compare L1 and L2 regularization behavior on sample tabular datasets.");
        a2.setDueDate(LocalDate.now().plusDays(10));
        a2.setMaxMarks(20);
        assignmentRepo.save(a2);

        // Sample Study Materials
        StudyMaterial sm1 = new StudyMaterial();
        sm1.setCourse(c1);
        sm1.setDepartment(cse);
        sm1.setFaculty(faculty);
        sm1.setTitle("Unit I: Lexical Analysis & Finite Automata Notes (Sample)");
        sm1.setUnitNumber("Unit 1");
        sm1.setMaterialType("Lecture Notes");
        sm1.setResourceUrl("https://www.ifet.ac.in");
        sm1.setDescription("Autonomous regulation notes covering DFA minimization and token recognition.");
        materialRepo.save(sm1);

        StudyMaterial sm2 = new StudyMaterial();
        sm2.setCourse(c3);
        sm2.setDepartment(cse);
        sm2.setFaculty(faculty);
        sm2.setTitle("Unit II: Supervised Learning & Decision Trees Slides (Sample)");
        sm2.setUnitNumber("Unit 2");
        sm2.setMaterialType("Slide Deck");
        sm2.setResourceUrl("https://www.ifet.ac.in");
        sm2.setDescription("Sample lecture deck for Semester 5 Autonomous syllabus.");
        materialRepo.save(sm2);

        // Sample Fee Records
        FeeRecord f1 = new FeeRecord();
        f1.setStudent(student);
        f1.setAcademicYear("2025-2026");
        f1.setSemester(5);
        f1.setTuitionFee(new BigDecimal("42500.00"));
        f1.setExamFee(new BigDecimal("2500.00"));
        f1.setTransportHostelFee(new BigDecimal("14000.00"));
        f1.setPaidAmount(new BigDecimal("59000.00"));
        f1.setDueDate(LocalDate.now().plusDays(30));
        f1.setStatus("PAID");
        f1.setReceiptNumber("IFET-REC-2026-001 (Sample)");
        feeRepo.save(f1);
    }

    private void seedPublicCampusCatalog() {
        Notice n1 = new Notice();
        n1.setTitle("Autonomous End-Semester Examination Schedule Notice (Sample)");
        n1.setCategory("Academics");
        n1.setTargetRole("ALL");
        n1.setContent("Sample notice: Timetable and hall ticket guidelines for Autonomous semester examinations are available inside the Student Portal.");
        n1.setPostedBy("Controller of Examinations (Sample)");
        n1.setPinned(true);
        noticeRepo.save(n1);

        Notice n2 = new Notice();
        n2.setTitle("IFET Smart Campus 360 Unified Portal Launch (Sample)");
        n2.setCategory("Campus");
        n2.setTargetRole("ALL");
        n2.setContent("Students, faculty, and administrators can access academic records, digital library, and Gemini AI assistants from one unified interface.");
        n2.setPostedBy("Campus Digital Cell");
        n2.setPinned(true);
        noticeRepo.save(n2);

        CampusEvent e1 = new CampusEvent();
        e1.setTitle("IFET Autonomous Tech Symposium (Sample Event)");
        e1.setCategory("Technical");
        e1.setEventDate(LocalDate.now().plusDays(14));
        e1.setVenue("Main Auditorium, IFET Nagar");
        e1.setOrganizer("Dept. of CSE & IT (Sample)");
        e1.setDescription("Inter-departmental coding sprint, paper presentations, and hardware prototype expo.");
        eventRepo.save(e1);

        CampusEvent e2 = new CampusEvent();
        e2.setTitle("Applied AI & Cloud Bootcamp (Sample Event)");
        e2.setCategory("Workshop");
        e2.setEventDate(LocalDate.now().plusDays(21));
        e2.setVenue("AI & Data Science Innovation Lab");
        e2.setOrganizer("Dept. of AI & DS (Sample)");
        e2.setDescription("Hands-on workshop on REST APIs, ML pipelines, and Gemini AI workflows.");
        eventRepo.save(e2);

        PlacementDrive p1 = new PlacementDrive();
        p1.setCompanyName("Sample Tech Partner A");
        p1.setRoleTitle("Junior Full-Stack Engineer (Sample Drive)");
        p1.setPackageLpa("Sample CTC Placeholder");
        p1.setDriveDate(LocalDate.now().plusDays(18));
        p1.setEligibleDepartments("CSE, IT, AI & DS, AI & ML");
        p1.setMinCgpa(new BigDecimal("7.00"));
        p1.setApplyLink("mailto:placement@ifet.ac.in");
        p1.setInternship(false);
        p1.setDescription("Sample demonstration placement drive. Replace with official Placement Cell records.");
        placementRepo.save(p1);

        PlacementDrive p2 = new PlacementDrive();
        p2.setCompanyName("Sample Cloud & AI Lab");
        p2.setRoleTitle("Summer AI Engineering Intern (Sample Internship)");
        p2.setPackageLpa("Sample Stipend Placeholder");
        p2.setDriveDate(LocalDate.now().plusDays(12));
        p2.setEligibleDepartments("CSE, AI & DS, AI & ML, IT");
        p2.setMinCgpa(new BigDecimal("7.50"));
        p2.setApplyLink("mailto:placement@ifet.ac.in");
        p2.setInternship(true);
        p2.setDescription("Sample internship opportunity for pre-final year students.");
        placementRepo.save(p2);

        DigitalLibraryResource d1 = new DigitalLibraryResource();
        d1.setTitle("Introduction to Algorithms (Sample Catalog Entry)");
        d1.setAuthor("T. H. Cormen et al.");
        d1.setCategory("Algorithms");
        d1.setDepartmentCode("CSE");
        d1.setIsbnOrCode("IFET-LIB-1001");
        d1.setResourceType("E-Book / Reference");
        d1.setAccessUrl("https://www.ifet.ac.in");
        d1.setAvailableCopies(12);
        libraryRepo.save(d1);

        DigitalLibraryResource d2 = new DigitalLibraryResource();
        d2.setTitle("Deep Learning Foundations (Sample Catalog Entry)");
        d2.setAuthor("I. Goodfellow et al.");
        d2.setCategory("Artificial Intelligence");
        d2.setDepartmentCode("AI & ML");
        d2.setIsbnOrCode("IFET-LIB-1002");
        d2.setResourceType("E-Book / Journal");
        d2.setAccessUrl("https://www.ifet.ac.in");
        d2.setAvailableCopies(8);
        libraryRepo.save(d2);

        AlumniProfile al1 = new AlumniProfile();
        al1.setFullName("Sample Alumni Mentor 1");
        al1.setGraduationYear(2021);
        al1.setDepartmentCode("CSE");
        al1.setCurrentCompany("Sample Software Organization");
        al1.setJobRole("Senior Software Engineer (Sample)");
        al1.setCity("Chennai");
        al1.setLinkedinUrl("https://www.ifet.ac.in");
        al1.setMentoringAvailable(true);
        alumniRepo.save(al1);

        LostFoundItem lf1 = new LostFoundItem();
        lf1.setItemName("Scientific Calculator (Sample Entry)");
        lf1.setItemType("FOUND");
        lf1.setLocation("Main Academic Block - Room 204");
        lf1.setReportedDate(LocalDate.now());
        lf1.setContactInfo("Campus Security Desk / college@ifet.ac.in");
        lf1.setDescription("Sample demonstration lost & found record.");
        lostFoundRepo.save(lf1);
    }
}
