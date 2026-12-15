-- IFET Smart Campus 360 - MySQL 8.0 Database Schema
-- IFET College of Engineering (Autonomous), Villupuram, Tamil Nadu

CREATE DATABASE IF NOT EXISTS ifet_smart_campus CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ifet_smart_campus;

CREATE TABLE IF NOT EXISTS departments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    degree VARCHAR(30) NOT NULL,
    accreditation VARCHAR(80) NOT NULL,
    hod_name VARCHAR(120),
    intake_capacity INT DEFAULT 60,
    description TEXT,
    labs_summary TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role ENUM('STUDENT', 'FACULTY', 'ADMIN') NOT NULL,
    phone VARCHAR(30),
    department_id BIGINT,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_users_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    register_number VARCHAR(40) NOT NULL UNIQUE,
    roll_number VARCHAR(40),
    batch_year VARCHAR(20) NOT NULL,
    semester INT NOT NULL DEFAULT 1,
    section VARCHAR(10) DEFAULT 'A',
    cgpa DECIMAL(4,2) DEFAULT 0.00,
    attendance_percentage DECIMAL(5,2) DEFAULT 0.00,
    blood_group VARCHAR(10),
    guardian_name VARCHAR(120),
    guardian_phone VARCHAR(30),
    hostel_day_scholar VARCHAR(30) DEFAULT 'Day Scholar',
    bus_route VARCHAR(80),
    CONSTRAINT fk_students_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS faculty (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    employee_code VARCHAR(40) NOT NULL UNIQUE,
    designation VARCHAR(100) NOT NULL,
    qualification VARCHAR(120),
    specialization VARCHAR(150),
    cabin_number VARCHAR(40),
    CONSTRAINT fk_faculty_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(30) NOT NULL UNIQUE,
    course_title VARCHAR(180) NOT NULL,
    department_id BIGINT NOT NULL,
    semester INT NOT NULL,
    credits INT NOT NULL DEFAULT 3,
    faculty_id BIGINT,
    CONSTRAINT fk_courses_dept FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE,
    CONSTRAINT fk_courses_faculty FOREIGN KEY (faculty_id) REFERENCES faculty(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS attendance_records (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    attendance_date DATE NOT NULL,
    status ENUM('PRESENT', 'ABSENT', 'OD') NOT NULL,
    marked_by_faculty_id BIGINT,
    remarks VARCHAR(255),
    UNIQUE KEY uq_attendance_slot (student_id, course_id, attendance_date),
    CONSTRAINT fk_att_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    CONSTRAINT fk_att_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT fk_att_faculty FOREIGN KEY (marked_by_faculty_id) REFERENCES faculty(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS internal_marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    cia1 DECIMAL(5,2) DEFAULT 0.00,
    cia2 DECIMAL(5,2) DEFAULT 0.00,
    model_exam DECIMAL(5,2) DEFAULT 0.00,
    assignment_score DECIMAL(5,2) DEFAULT 0.00,
    max_marks DECIMAL(5,2) DEFAULT 100.00,
    updated_by_faculty_id BIGINT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_internal_student_course (student_id, course_id),
    CONSTRAINT fk_marks_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    CONSTRAINT fk_marks_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS exam_results (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    semester INT NOT NULL,
    course_code VARCHAR(30) NOT NULL,
    course_title VARCHAR(180) NOT NULL,
    grade VARCHAR(10) NOT NULL,
    grade_points INT NOT NULL,
    credits INT NOT NULL,
    result_status ENUM('PASS', 'ARREAR') NOT NULL DEFAULT 'PASS',
    CONSTRAINT fk_results_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS timetable_slots (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    department_id BIGINT NOT NULL,
    semester INT NOT NULL,
    day_of_week VARCHAR(20) NOT NULL,
    period_number INT NOT NULL,
    time_slot VARCHAR(40) NOT NULL,
    course_code VARCHAR(30) NOT NULL,
    course_title VARCHAR(180) NOT NULL,
    faculty_name VARCHAR(120),
    room_number VARCHAR(40),
    CONSTRAINT fk_tt_dept FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS assignments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_id BIGINT NOT NULL,
    faculty_id BIGINT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    due_date DATE NOT NULL,
    max_marks INT DEFAULT 20,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_assign_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT fk_assign_faculty FOREIGN KEY (faculty_id) REFERENCES faculty(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS assignment_submissions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    assignment_id BIGINT NOT NULL,
    student_id BIGINT NOT NULL,
    submission_url VARCHAR(500),
    notes TEXT,
    marks_awarded INT,
    status ENUM('SUBMITTED', 'GRADED') NOT NULL DEFAULT 'SUBMITTED',
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_assign_student (assignment_id, student_id),
    CONSTRAINT fk_sub_assignment FOREIGN KEY (assignment_id) REFERENCES assignments(id) ON DELETE CASCADE,
    CONSTRAINT fk_sub_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS study_materials (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_id BIGINT NOT NULL,
    department_id BIGINT NOT NULL,
    faculty_id BIGINT,
    title VARCHAR(200) NOT NULL,
    unit_number VARCHAR(30),
    material_type VARCHAR(40) NOT NULL DEFAULT 'PDF Notes',
    resource_url VARCHAR(500) NOT NULL,
    description TEXT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_mat_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT fk_mat_dept FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE,
    CONSTRAINT fk_mat_faculty FOREIGN KEY (faculty_id) REFERENCES faculty(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS fee_records (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    semester INT NOT NULL,
    tuition_fee DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    exam_fee DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    transport_hostel_fee DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    paid_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    due_date DATE,
    status ENUM('PAID', 'PARTIAL', 'PENDING') NOT NULL DEFAULT 'PENDING',
    receipt_number VARCHAR(60),
    CONSTRAINT fk_fee_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS events (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(60) NOT NULL,
    event_date DATE NOT NULL,
    venue VARCHAR(180) NOT NULL,
    organizer VARCHAR(150),
    description TEXT,
    registration_open BOOLEAN NOT NULL DEFAULT TRUE,
    max_participants INT DEFAULT 200,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS event_registrations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_id BIGINT NOT NULL,
    user_id BIGINT,
    participant_name VARCHAR(150) NOT NULL,
    participant_email VARCHAR(150) NOT NULL,
    department_code VARCHAR(30),
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_event_participant (event_id, participant_email),
    CONSTRAINT fk_evtreg_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    CONSTRAINT fk_evtreg_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS notices (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(60) NOT NULL,
    target_role ENUM('ALL', 'STUDENT', 'FACULTY') NOT NULL DEFAULT 'ALL',
    content TEXT NOT NULL,
    posted_by VARCHAR(120) NOT NULL,
    is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admission_enquiries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    applicant_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    preferred_department VARCHAR(80) NOT NULL,
    qualification VARCHAR(100) NOT NULL,
    cutoff_or_score VARCHAR(40),
    message TEXT,
    status ENUM('NEW', 'REVIEWED', 'COUNSELLING_SCHEDULED', 'ADMITTED', 'CLOSED') NOT NULL DEFAULT 'NEW',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS placements (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(150) NOT NULL,
    role_title VARCHAR(150) NOT NULL,
    package_lpa VARCHAR(60) NOT NULL,
    drive_date DATE,
    eligible_departments VARCHAR(180) NOT NULL,
    min_cgpa DECIMAL(4,2) DEFAULT 6.00,
    apply_link VARCHAR(500),
    is_internship BOOLEAN NOT NULL DEFAULT FALSE,
    description TEXT
);

CREATE TABLE IF NOT EXISTS grievances (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    reporter_name VARCHAR(150) NOT NULL,
    reporter_email VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('OPEN', 'IN_PROGRESS', 'RESOLVED') NOT NULL DEFAULT 'OPEN',
    admin_remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_griev_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS lost_found_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    item_name VARCHAR(150) NOT NULL,
    item_type ENUM('LOST', 'FOUND') NOT NULL,
    location VARCHAR(150) NOT NULL,
    reported_date DATE NOT NULL,
    contact_info VARCHAR(150) NOT NULL,
    description TEXT,
    status ENUM('OPEN', 'CLAIMED') NOT NULL DEFAULT 'OPEN',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS digital_library_resources (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(220) NOT NULL,
    author VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,
    department_code VARCHAR(30) NOT NULL,
    isbn_or_code VARCHAR(60),
    resource_type VARCHAR(50) NOT NULL,
    access_url VARCHAR(500),
    available_copies INT DEFAULT 1
);

CREATE TABLE IF NOT EXISTS alumni_profiles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    graduation_year INT NOT NULL,
    department_code VARCHAR(30) NOT NULL,
    current_company VARCHAR(150) NOT NULL,
    job_role VARCHAR(150) NOT NULL,
    city VARCHAR(100),
    linkedin_url VARCHAR(300),
    mentoring_available BOOLEAN NOT NULL DEFAULT TRUE
);
