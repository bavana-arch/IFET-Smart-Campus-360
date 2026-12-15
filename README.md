# IFET Smart Campus 360

Unified, AI-powered college website and digital campus management platform for **IFET College of Engineering (Autonomous), Villupuram, Tamil Nadu, India**.

## Project Folder Structure

```text
IFET-SMART-CAMPUS-AI/
├── frontend/                   # React.js + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/         # Reusable UI (Navbar, Footer, GlassCard, IfetLogo, PortalShell, AiAssistantModal)
│   │   ├── context/            # AuthContext (JWT session & role state)
│   │   ├── data/               # Verified institutional baseline & clearly labeled sample placeholders
│   │   ├── pages/              # HomePage, PublicPages (11 modules), CampusServicesPages, Portals, LoginPage
│   │   └── services/           # Centralized apiClient.js
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/                    # Java + Spring Boot 3 + Spring Security + JWT + JPA + Gemini Proxy
│   ├── src/main/java/com/ifet/smartcampus/
│   │   ├── config/             # SecurityConfig, JwtUtil, JwtAuthFilter, DataInitializer
│   │   ├── controller/         # Auth, Public, Student, Faculty, Admin, Ai controllers
│   │   ├── model/              # 22 JPA Entities mapped to MySQL
│   │   ├── repository/         # Spring Data JPA repositories
│   │   └── service/            # AuthService, GeminiAiService
│   ├── src/main/resources/application.yml
│   ├── .env.example
│   └── pom.xml
├── database/
│   ├── schema.sql              # MySQL 8.0 DDL for all 22 tables
│   └── seed.sql                # Sample institutional & catalog seed records
└── docs/
    ├── API_DOCUMENTATION.md
    ├── DATABASE_SCHEMA.md
    └── DEPLOYMENT.md
```

## Prerequisites

- **Node.js** 18+ and **npm** 9+
- **Java** 17+ (JDK 17 / 21 recommended) and **Apache Maven** 3.9+
- **MySQL Server** 8.0+
- **Gemini API Key** (from Google AI Studio, configured strictly on the backend via `GEMINI_API_KEY`)

## Installation & Execution

### 1. Database Setup (MySQL)

```sql
SOURCE database/schema.sql;
SOURCE database/seed.sql;
```

### 2. Backend Setup (Spring Boot)

1. Copy `backend/.env.example` to `backend/.env` or export environment variables:
   - `DB_URL`
   - `DB_USERNAME`
   - `DB_PASSWORD`
   - `JWT_SECRET` (32+ chars)
   - `GEMINI_API_KEY`
2. Run from `backend/`:
   ```bash
   mvn spring-boot:run
   ```
   Backend starts on `http://localhost:8080`. On first startup, `DataInitializer` seeds sample demonstration accounts (`Password: Ifet@2026`):
   - **Student Demo:** `student.demo@ifet.ac.in`
   - **Faculty Demo:** `faculty.demo@ifet.ac.in`
   - **Admin Demo:** `admin.demo@ifet.ac.in`

### 3. Frontend Setup (React + Vite)

1. Install packages from `frontend/`:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`. Vite proxies `/api/*` requests directly to `http://localhost:8080`.

## Institutional Integrity Note

Verified institutional facts (name, Autonomous status, Anna University affiliation, NAAC/NBA accreditations, TNEA Code `1408`, Vision & Mission, campus address, official phone numbers, and official emails) are sourced from IFET College of Engineering records (`ifet.ac.in`). Sample students, faculty profiles, placement metrics, and event schedules are explicitly labeled as sample demonstration data.
