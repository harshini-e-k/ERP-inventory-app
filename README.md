# BackOffice ERP — Inventory Management

A full-stack inventory ERP starter built with React, Spring Boot, and PostgreSQL.

## Run locally

Frontend:
```powershell
cd frontend
npm install
npm run dev
```

Backend:
```powershell
cd backend
& 'C:\Users\harsh\.maven\maven-3.10.3\bin\mvn.cmd' spring-boot:run
```

Open http://localhost:5173.

## Docker

```powershell
docker compose up --build
```

Frontend: http://localhost:5173
Backend: http://localhost:8080
PostgreSQL: localhost:5432
