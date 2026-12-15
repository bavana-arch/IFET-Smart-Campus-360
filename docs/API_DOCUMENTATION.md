# IFET Smart Campus 360 — REST API Documentation

Base URL (Local Dev): `http://localhost:8080`  
Authentication: Bearer JWT (`Authorization: Bearer <token>`)

## 1. Authentication (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Public | Authenticate with `{ email, password, role }` and receive JWT token + user summary |
| `GET` | `/api/auth/me` | Authenticated | Return current signed-in user profile |

## 2. Public Website & Campus Services (`/api/public`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/public/departments` | Public | List all academic departments |
| `GET` | `/api/public/notices` | Public | List smart notice board announcements |
| `GET` | `/api/public/events` | Public | List campus events & workshops |
| `POST` | `/api/public/events/{id}/register` | Public | Register a participant for an event |
| `POST` | `/api/public/admissions` | Public | Submit an online admission enquiry |
| `GET` | `/api/public/placements` | Public | List placement drives (optional `?internship=true`) |
| `GET` | `/api/public/library` | Public | Browse digital library resources (optional `?department=CSE`) |
| `GET` | `/api/public/alumni` | Public | Browse alumni network mentors |
| `GET` | `/api/public/lost-found` | Public | List lost & found items |
| `POST` | `/api/public/lost-found` | Public | Report a lost or found item |
| `POST` | `/api/public/grievances` | Public | Submit a campus grievance ticket |
| `GET` | `/api/public/grievances?email=...` | Public | Look up grievance tickets by email |
| `GET` | `/api/public/faq` | Public | Fetch verified institutional FAQs |

## 3. Student Portal (`/api/student`, Role: `STUDENT`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/student/dashboard` | KPIs, pending fees, recent notices, registered events |
| `GET` | `/api/student/profile` | Student academic profile & Digital ID fields |
| `GET` | `/api/student/attendance` | Course-wise attendance log |
| `GET` | `/api/student/marks` | Continuous internal assessment marks |
| `GET` | `/api/student/results` | End-semester exam results |
| `GET` | `/api/student/timetable` | Department & semester class timetable |
| `GET` | `/api/student/assignments` | Assignments paired with submission status |
| `POST` | `/api/student/assignments/{id}/submit` | Submit or update assignment URL & notes |
| `GET` | `/api/student/materials` | Department study materials |
| `GET` | `/api/student/fees` | Fee records and payment receipts |
| `GET` | `/api/student/internships` | Active internship opportunities |
| `POST` | `/api/student/events/{eventId}/register` | One-click authenticated student event registration |

## 4. Faculty Portal (`/api/faculty`, Role: `FACULTY`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/faculty/dashboard` | Faculty profile, assigned courses, summary counts |
| `GET` | `/api/faculty/students` | List students (optional `?department=CSE`) |
| `GET` | `/api/faculty/courses` | Assigned or department courses |
| `POST` | `/api/faculty/attendance` | Mark or update attendance for a student/course/date |
| `POST` | `/api/faculty/marks` | Save or update CIA1, CIA2, Model Exam, Assignment scores |
| `GET` / `POST` | `/api/faculty/assignments` | List or publish new course assignments |
| `GET` / `POST` | `/api/faculty/materials` | List or upload study materials |
| `POST` | `/api/faculty/announcements` | Publish notices to Notice Board |
| `GET` | `/api/faculty/reports` | Student performance & attendance report table |

## 5. Admin Portal (`/api/admin`, Role: `ADMIN`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/admin/analytics` | Institutional counts (students, faculty, departments, admissions, grievances) |
| `GET` / `POST` | `/api/admin/students` | List or enroll student accounts |
| `GET` / `POST` | `/api/admin/faculty` | List or create faculty accounts |
| `GET` / `POST` | `/api/admin/departments` | List or save departments |
| `GET` | `/api/admin/admissions` | View admission enquiries |
| `PATCH` | `/api/admin/admissions/{id}/status` | Update admission enquiry status |
| `GET` / `POST` | `/api/admin/fees` | View or create fee ledger entries |
| `GET` / `POST` | `/api/admin/events` | View or create campus events |
| `GET` / `POST` | `/api/admin/notices` | View or publish notices |
| `GET` / `PATCH` | `/api/admin/grievances` | View or resolve grievances |

## 6. AI Features (`/api/ai`)

All Gemini calls execute server-side in `GeminiAiService` using `GEMINI_API_KEY`.

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/ai/college-assistant` | Public | Answer IFET departments, admissions, facilities, and academics questions |
| `POST` | `/api/ai/study-assistant` | Public | Explain academic concepts with subject context |
| `POST` | `/api/ai/career-guidance` | Public | Suggest career paths from department, interests, and skills |
| `POST` | `/api/ai/smart-faq` | Public | Concise grounded institutional FAQ answers |
| `POST` | `/api/ai/academic-insights` | Authenticated | Analyze authorized student/cohort academic data for improvements |
