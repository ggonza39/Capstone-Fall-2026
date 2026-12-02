# Capstone-Fall-2026: Tech Smart Learning for Seniors – Website Modernization and Accessibility Enhancement

### Live Website
https://capstone-fall-2026.vercel.app/

## Team Name
- Tech Smart Web Team -

## Team Roster & Roles
- **Team Lead & Project Coordinator**
  - Gilberto Gonzalez (Project Management, Requirements Engineering & Sponsor Liaison)
- **Web Accessibility Specialist & Front-End Developer**
  - Jazmine Harvey (WCAG Compliance, Responsive Design & Accessible Forms)
- **UI/UX Specialist and Mock API Service Layer Developer**
  - Jake Schramm (User Journeys, Personas, Wireframes & Usability Testing)
- **Lead Web Developer**
  - Jordan Toney (Core Architecture, Landing Pages & Website Admin System)
- **Integration Engineer & Backend API Specialist**
  - Elvin Chi (Shared API Contract, Mock API Endpoints & REST Integration)

## Project Overview
Tech Smart Learning for Seniors is a nonprofit organization focused on helping senior adults successfully use technology and connecting volunteers and supporters with opportunities to assist the senior community.

The primary goal of this capstone project is to design and develop a modern, accessible, and responsive website that clearly serves the organization's major audiences, improves the visitor experience, and provides a technical foundation for future growth. Rather than a simple visual redesign, this project follows an iterative, user-centered design process to restructure content and guide distinct user pathways:

- **People Seeking Help:** Primarily senior adults and others looking for technology assistance, services, or contact details.
- **People Wanting to Help:** Volunteers, donors, and community partners looking to support the organization's mission.
- **Website Administrator:** Authorized personnel responsible for updating site content without editing source code.

## Tools & Collaboration

The project uses the following tools to support design, development, accessibility testing, and project management:

- **Version Control & Project Management:** GitHub  
  GitHub is used to host the source code repository, manage the product backlog, track issues, and document project artifacts. GitHub Issues and Projects serve as the foundation for user stories, tasks, and milestone deliverables (Milestones 1–3), maintaining clear alignment across the team.

- **UI/UX & Information Architecture Design:** Figma & PlantUML  
  Figma and PlantUML are used to build user personas, design site navigation layouts, and map key visitor journeys for "I Need Help" and "I Want to Help" audience pathways prior to major implementation.

- **Frontend Development:** Next.js (React + TypeScript) / Modern Web Framework  
  A modern, responsive front-end stack prioritizing low operational cost, rapid accessibility implementation, accessible UI components, and straightforward REST API integration.

- **Backend & API Infrastructure:** REST API & Mock API Endpoints  
  The website communicates via RESTful API integration. Postman is used to collaborate with Team 30 on the shared API contract. A mocked backend endpoint layer ensures the website team can build, validate, and test form submission workflows independently of the backend delivery timeline.

- **Accessibility & Usability Testing:** WAVE, axe DevTools, Screen Readers (NVDA/VoiceOver)  
  Comprehensive accessibility tooling to enforce WCAG standards, keyboard navigation, proper semantic structure, readable typography, high color contrast, and alt-text implementations for older adult users.

- **CI/CD Pipeline & Hosting:** GitHub Actions & Vercel  
  Automated testing and continuous integration via GitHub Actions enforce code quality standards before merging to `main`. Continuous deployment is powered by Vercel for preview and production builds.

- **Team Communication:** Microsoft Teams  
  Used for weekly meetings, sponsor check-ins, asynchronous team coordination, and development updates.

## Performance and SEO

The latest November 10, 2026 **local production-build follow-up meets all five Lighthouse targets in all five mobile runs**: FCP **1.186 s**, LCP **1.223 s**, TBT **0 ms median** (range **0–90 ms**, target <200 ms), Speed Index **2.227 s**, and SEO **100/100**. The homepage now ships complete HTML with a small interaction script, reducing initial gzip JavaScript from 82,615 to 3,574 bytes. See the [implementation and evidence](tests/performance/tbt-static-home-optimization.md).

**Deployment and another public audit are required to confirm this new fix.** The latest measured public build still has **457 ms median TBT**, with four of five targets met; the new local result does not replace that measurement. See the [performance README](tests/performance/README.md) and [final report](tests/performance/final-performance-and-seo-results.md) for public results, historical comparisons, and CPU-calibration limitations. One latest local run reported a slow-CPU warning; every run is retained.

## Sandbox administration

Use **Admin** in the site header to open the separate administration demonstration. Log in with username `admin` and password `admin123` to view placeholders for workshop listing, workshop creation, workshop editing, and selected informational content.

The client-side access mechanism is for sandbox/testing only and is **not production authentication or role-based access control**. See [Sandbox administration](documentation/sandbox-administration.md) for access behavior, limitations, and verification steps.

## Repository Structure
- `/documentation` — Requirements engineering document, API contract specs, and future-development roadmap
- `/design` — Wireframes, user journeys, information architecture maps, and persona assets
- `/capstonefall2026` — Core website source code (frontend layouts, components, admin interface)
- `/mocks` — Mock API server scripts and dummy data response schemas
- `/tests` — Usability testing logs and web accessibility test suites
