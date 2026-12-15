# IFET Smart Campus 360 — Deployment Guide

## 1. Environment Security Checklist

- Set a cryptographically strong `JWT_SECRET` (minimum 32+ random characters).
- Provide `GEMINI_API_KEY` exclusively in the backend runtime environment — never in `frontend/.env`.
- Restrict `CORS_ALLOWED_ORIGINS` to your production HTTPS domain(s).
- Use a dedicated least-privilege MySQL user instead of `root` in production.
- Set `spring.jpa.hibernate.ddl-auto=validate` in production after applying `database/schema.sql`.

## 2. Build Frontend Bundle

```bash
cd frontend
npm ci
VITE_API_BASE_URL=https://api.yourdomain.edu npm run build
```

Deploy `frontend/dist/` to Nginx, Vercel, Netlify, or serve via CDN.

## 3. Build & Run Spring Boot Backend

```bash
cd backend
mvn clean package -DskipTests
java -jar target/smart-campus-360-1.0.0.jar
```

Required production environment variables:
- `SERVER_PORT=8080`
- `DB_URL=jdbc:mysql://<host>:3306/ifet_smart_campus?useSSL=true&serverTimezone=Asia/Kolkata`
- `DB_USERNAME=<db_user>`
- `DB_PASSWORD=<db_password>`
- `JWT_SECRET=<256_bit_secret>`
- `GEMINI_API_KEY=<google_ai_studio_key>`
- `CORS_ALLOWED_ORIGINS=https://campus.ifet.ac.in`

## 4. Reverse Proxy (Nginx Example)

Route `/` to `frontend/dist` (with `try_files $uri /index.html;` for React Router) and `/api/` to `http://127.0.0.1:8080/api/`.
