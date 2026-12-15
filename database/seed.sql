-- IFET Smart Campus 360 - Sample Demonstration Seed Data
-- Note: Verified institutional structure is combined with clearly labeled sample records for portal testing.
USE ifet_smart_campus;

INSERT IGNORE INTO departments (code, name, degree, accreditation, hod_name, intake_capacity, description, labs_summary) VALUES
('CSE', 'Computer Science and Engineering', 'B.E.', 'NBA Accredited', 'Sample HOD Profile (CSE)', 120, 'Algorithms, Cloud Systems, Distributed Computing & Cyber Security Specialization.', 'High-Performance Computing Lab, Cyber Security Lab, Cloud & Full-Stack Studio'),
('AI & DS', 'Artificial Intelligence and Data Science', 'B.Tech.', 'Autonomous Curriculum', 'Sample HOD Profile (AI & DS)', 60, 'Statistical Learning, Big Data Analytics, NLP & Generative AI Foundations.', 'AI Innovation Lab, Data Engineering & Visualization Lab'),
('AI & ML', 'Artificial Intelligence and Machine Learning', 'B.E.', 'Autonomous Curriculum', 'Sample HOD Profile (AI & ML)', 60, 'Deep Learning, Computer Vision, Neural Architectures & Intelligent Systems.', 'GPU Compute & Deep Learning Lab, Robotics & Vision Studio'),
('IT', 'Information Technology', 'B.Tech.', 'Autonomous Curriculum', 'Sample HOD Profile (IT)', 60, 'Enterprise Web Engineering, DevOps, Database Systems & Network Security.', 'Enterprise Software Lab, Network & Cloud Infrastructure Lab'),
('ECE', 'Electronics and Communication Engineering', 'B.E.', 'NBA Accredited', 'Sample HOD Profile (ECE)', 120, 'VLSI Design, Embedded Systems, IoT Connectivity & Signal Processing.', 'VLSI Design Lab, Embedded & IoT Systems Lab, RF & Microwave Lab'),
('EEE', 'Electrical and Electronics Engineering', 'B.E.', 'NBA Accredited', 'Sample HOD Profile (EEE)', 60, 'Power Systems, Smart Grids, Electric Vehicles & Industrial Automation.', 'Power Electronics Lab, Machines & Drives Lab, Smart Grid Simulation Lab'),
('MECH', 'Mechanical Engineering', 'B.E.', 'Autonomous Curriculum', 'Sample HOD Profile (MECH)', 60, 'CAD/CAM, Robotics, Thermal Engineering & Smart Manufacturing.', 'CAD/CAM & CNC Lab, Thermal Engineering Lab, Mechatronics Workshop'),
('CIVIL', 'Civil Engineering', 'B.E.', 'Autonomous Curriculum', 'Sample HOD Profile (CIVIL)', 60, 'Structural Engineering, Sustainable Materials & Geospatial Surveying.', 'Concrete & Structural Testing Lab, Survey & Geospatial Lab'),
('S&H', 'Science and Humanities', 'Foundation', 'Core Department', 'Sample HOD Profile (S&H)', 0, 'Applied Mathematics, Physics, Chemistry & Professional Communication.', 'Engineering Physics Lab, Applied Chemistry Lab, Language & Communication Lab'),
('MBA', 'Management Studies', 'M.B.A.', 'PG Program', 'Sample HOD Profile (MBA)', 60, 'Business Analytics, Finance, Operations, HR & Technology Leadership.', 'Business Analytics Lab, Executive Seminar Hall');

INSERT IGNORE INTO notices (title, category, target_role, content, posted_by, is_pinned) VALUES
('Autonomous End-Semester Examination Schedule Notice (Sample)', 'Academics', 'ALL', 'Sample notice: Timetable and hall ticket guidelines for the upcoming Autonomous semester examinations are published on the Student Portal.', 'Controller of Examinations (Sample)', TRUE),
('IFET Smart Campus 360 Digital Portal Launch (Sample)', 'Campus', 'ALL', 'Students and faculty can now access attendance, internal marks, digital library, and Gemini-powered AI assistants from one unified platform.', 'Campus IT Cell (Sample)', TRUE),
('Industry Readiness & Coding Bootcamp Registration (Sample)', 'Placement', 'STUDENT', 'Sample notice: Final-year and pre-final-year students are invited to register for the upcoming Spring Boot & Cloud readiness workshop.', 'Training & Placement Cell', FALSE);

INSERT IGNORE INTO events (title, category, event_date, venue, organizer, description, registration_open, max_participants) VALUES
('IFET Autonomous Tech Symposium (Sample Event)', 'Technical', DATE_ADD(CURDATE(), INTERVAL 14 DAY), 'Main Auditorium, IFET Nagar', 'Dept. of CSE & IT (Sample)', 'Inter-departmental hackathon, technical paper presentations, and hardware prototype expo.', TRUE, 300),
('Applied AI & Cloud Engineering Bootcamp (Sample Event)', 'Workshop', DATE_ADD(CURDATE(), INTERVAL 21 DAY), 'AI & Data Science Innovation Lab', 'Dept. of AI & DS (Sample)', 'Hands-on session covering REST APIs, ML pipelines, and Gemini AI prompt architecture.', TRUE, 120),
('Alumni Mentoring & Placement Readiness Conclave (Sample Event)', 'Career', DATE_ADD(CURDATE(), INTERVAL 30 DAY), 'Placement & Seminar Block', 'Alumni & Placement Cell', 'Mock interviews, resume reviews, and career guidance sessions with sample alumni mentors.', TRUE, 200);

INSERT IGNORE INTO digital_library_resources (title, author, category, department_code, isbn_or_code, resource_type, access_url, available_copies) VALUES
('Introduction to Algorithms (Sample Catalog Entry)', 'T. H. Cormen et al.', 'Algorithms', 'CSE', 'IFET-LIB-1001', 'E-Book / Reference', 'https://www.ifet.ac.in', 12),
('Deep Learning Foundations (Sample Catalog Entry)', 'I. Goodfellow et al.', 'Artificial Intelligence', 'AI & ML', 'IFET-LIB-1002', 'E-Book / Journal', 'https://www.ifet.ac.in', 8),
('Digital Signal Processing Principles (Sample Catalog Entry)', 'J. G. Proakis', 'Electronics', 'ECE', 'IFET-LIB-1003', 'Reference Text', 'https://www.ifet.ac.in', 10),
('Power System Analysis (Sample Catalog Entry)', 'J. Grainger & W. Stevenson', 'Electrical', 'EEE', 'IFET-LIB-1004', 'Reference Text', 'https://www.ifet.ac.in', 7),
('Data Analytics for Enterprise Decisions (Sample Catalog Entry)', 'Sample Academic Press', 'Management', 'MBA', 'IFET-LIB-1005', 'Case Study Pack', 'https://www.ifet.ac.in', 15);

INSERT IGNORE INTO placements (company_name, role_title, package_lpa, drive_date, eligible_departments, min_cgpa, apply_link, is_internship, description) VALUES
('Sample Tech Partner A', 'Junior Full-Stack Engineer (Sample Drive)', 'Sample CTC Placeholder', DATE_ADD(CURDATE(), INTERVAL 18 DAY), 'CSE, IT, AI & DS, AI & ML', 7.00, 'mailto:placement@ifet.ac.in', FALSE, 'Sample demonstration placement listing. Replace with verified Training & Placement Cell drive records.'),
('Sample Embedded Systems Corp', 'Embedded & IoT Trainee (Sample Drive)', 'Sample CTC Placeholder', DATE_ADD(CURDATE(), INTERVAL 25 DAY), 'ECE, EEE, MECH', 6.50, 'mailto:placement@ifet.ac.in', FALSE, 'Sample demonstration core engineering drive for embedded C and industrial automation roles.'),
('Sample Cloud & AI Lab', 'Summer AI Engineering Intern (Sample Internship)', 'Sample Stipend Placeholder', DATE_ADD(CURDATE(), INTERVAL 12 DAY), 'CSE, AI & DS, AI & ML, IT', 7.50, 'mailto:placement@ifet.ac.in', TRUE, '6-month sample internship opportunity focused on Java Spring Boot, React, and applied AI workflows.');

INSERT IGNORE INTO alumni_profiles (full_name, graduation_year, department_code, current_company, job_role, city, linkedin_url, mentoring_available) VALUES
('Sample Alumni Mentor 1', 2021, 'CSE', 'Sample Software Organization', 'Senior Software Engineer (Sample)', 'Chennai', 'https://www.ifet.ac.in', TRUE),
('Sample Alumni Mentor 2', 2020, 'ECE', 'Sample Semiconductor Organization', 'VLSI Verification Engineer (Sample)', 'Bengaluru', 'https://www.ifet.ac.in', TRUE),
('Sample Alumni Mentor 3', 2022, 'MBA', 'Sample Consulting Group', 'Business Analyst (Sample)', 'Chennai', 'https://www.ifet.ac.in', TRUE);

INSERT IGNORE INTO lost_found_items (item_name, item_type, location, reported_date, contact_info, description, status) VALUES
('Scientific Calculator (Sample Entry)', 'FOUND', 'Main Academic Block - Room 204', CURDATE(), 'Campus Security Desk / college@ifet.ac.in', 'Sample demonstration lost & found record stored in MySQL.', 'OPEN'),
('Blue Engineering Drawing Tube (Sample Entry)', 'LOST', 'Central Library Reading Hall', CURDATE(), 'Student Affairs Office', 'Sample demonstration lost item listing.', 'OPEN');
