# IFET Smart Campus 360 — Database Schema Overview

Schema Script: `database/schema.sql`  
Seed Script: `database/seed.sql`  
Database Engine: **MySQL 8.0** (`utf8mb4_unicode_ci`)

## Core Entity Groups

1. **Identity & Academic Structure**
   - `departments`: Official 10 departments (`CSE`, `AI & DS`, `AI & ML`, `IT`, `ECE`, `EEE`, `MECH`, `CIVIL`, `S&H`, `MBA`).
   - `users`: Unified login credentials (`email`, BCrypt `password_hash`, `role` ENUM `STUDENT`/`FACULTY`/`ADMIN`, `department_id`).
   - `students`: Extended profile (`register_number`, `roll_number`, `batch_year`, `semester`, `section`, `cgpa`, `attendance_percentage`, `blood_group`, guardian & transport fields).
   - `faculty`: Extended profile (`employee_code`, `designation`, `qualification`, `specialization`, `cabin_number`).
   - `courses`: Subject catalog linked to `departments` and `faculty`.

2. **Academic Operations**
   - `attendance_records`: Unique `(student_id, course_id, attendance_date)` attendance entries (`PRESENT`, `ABSENT`, `OD`).
   - `internal_marks`: Unique `(student_id, course_id)` CIA-1, CIA-2, Model Exam, and Assignment marks.
   - `exam_results`: Semester grade records (`grade`, `grade_points`, `credits`, `result_status`).
   - `timetable_slots`: Weekly schedule slots per department and semester.
   - `assignments` & `assignment_submissions`: Course tasks and student submissions.
   - `study_materials`: Unit-wise notes, slide decks, and resource links.
   - `fee_records`: Academic year & semester fee breakdowns (`tuition_fee`, `exam_fee`, `transport_hostel_fee`, `paid_amount`, `status`, `receipt_number`).

3. **Campus Services & Portals**
   - `events` & `event_registrations`: Event catalog and duplicate-safe registrations.
   - `notices`: Smart Notice Board circulars targeted by role (`ALL`, `STUDENT`, `FACULTY`).
   - `admission_enquiries`: Online enquiry pipeline (`NEW`, `REVIEWED`, `COUNSELLING_SCHEDULED`, `ADMITTED`, `CLOSED`).
   - `placements`: Placement drives and internships (`is_internship`).
   - `grievances`: Ticket-tracked campus grievances (`OPEN`, `IN_PROGRESS`, `RESOLVED`).
   - `lost_found_items`: Campus Lost & Found board (`LOST`, `FOUND`).
   - `digital_library_resources`: Searchable department e-books & references.
   - `alumni_profiles`: Alumni mentoring directory.
