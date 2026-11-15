---
title: Docease
year: 2025
summary: A clinic management system for patients, OPD queues, prescriptions and billing, built on FastAPI, PostgreSQL and React.
highlights:
  - Separate Doctor and Assistant roles, with JWT auth and role-based access control
  - Live OPD queue tracking, visit notes and prescriptions printed as PDFs
  - Billing, invoices and clinic settings in one mobile-friendly app
tags: [Web, Backend]
stack: [FastAPI, PostgreSQL, SQLAlchemy, React, Vite, Tailwind CSS, React Query]
links:
  - { label: Live demo, url: "https://doc-ease-eight.vercel.app" }
  - { label: Code, url: "https://github.com/22shubh22/DocEase" }
---

## The problem

Small clinics often run patients, the waiting queue, prescriptions and bills on paper or spreadsheets. Docease puts that whole day-to-day workflow in one app.

## What I built

- **Backend:** FastAPI with PostgreSQL through SQLAlchemy. JWT authentication with role-based access, so doctors and assistants see and do different things.
- **Frontend:** React on Vite with Tailwind CSS. React Query handles server state, which keeps the OPD queue view current without manual refreshes.
- **Features:** patient records, a real-time OPD queue, visit and doctor notes, prescriptions with PDF generation, billing and invoices, clinic settings and an admin portal.
