# Service Health Dashboard

A clean, responsive web dashboard for monitoring the operational status, response times, and availability of web services and APIs.

Built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, this project demonstrates modular component architecture, strict type safety, controlled state management, and real-time filtering designed for frontend and DevOps workflows.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Current Limitations (MVP)](#current-limitations-mvp)
- [Roadmap](#roadmap)

---

## Overview

In modern production environments, engineering and DevOps teams need a centralized view to quickly identify which services are healthy, which are experiencing performance degradation, and which are unavailable.

The **Service Health Dashboard** provides:

- At-a-glance system status summaries (`Operational`, `Degraded`, `Down`, `Unknown`)
- Real-time search and status filtering across monitored services
- Detailed service cards displaying response times, endpoints, and last check timestamps

---

## Features

### Implemented (MVP)

- **Status Overview Cards:** Live counters for Total, Operational, Degraded, Down, and Unknown services dynamically synchronized with active filters.
- **Real-Time Search & Filtering:** Search services by name or description and filter by status simultaneously, with a one-click filter reset.
- **Service Monitoring Cards:** Displays service name, description, external URL, current status, response time in milliseconds (`ms`), and formatted last-checked timestamp.
- **Graceful Null & Empty Handling:** Safely handles missing response times (`Unavailable`), unchecked services (`Never checked`), and empty filter results.
- **Responsive Layout:** Adapts cleanly across mobile, tablet, and desktop viewports.

---

## Tech Stack

- **Frontend Framework:** [React](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Build Tool & Dev Server:** [Vite](https://vite.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)

---

## Project Structure

```text
service-health-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── ServiceFilters.tsx
│   │   ├── ServiceList.tsx
│   │   ├── Sidebar.tsx
│   │   └── SummaryCards.tsx
│   ├── data/
│   │   └── mockServices.ts
│   ├── types/
│   │   └── service.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```
