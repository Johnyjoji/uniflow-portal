

# University Student Portal — Implementation Plan

## Overview
A modern, glassmorphism-styled university student portal built as a single-page application. No backend, no login — pure frontend with component-driven architecture and SPA routing.

---

## Phase 1: Foundation & Design System

- **Color system**: Deep Indigo/Slate primary (`#1E293B`, `#334155`), Cyan/Teal accents (`#06B6D4`, `#22D3EE`), glassmorphic surfaces (`bg-white/60`, `backdrop-blur-xl`, `border-white/30`)
- **Typography**: Inter (body) + Poppins (headings), clean hierarchy
- **Glass card component**: Reusable wrapper with blur, transparency, and subtle borders
- **Status color tokens**: Emerald (success), Amber (warning), Rose (error)

## Phase 2: Global Navigation

- **Top navbar** — always visible, no sidebar anywhere
  - Left: University logo + name
  - Center: 7 primary tabs (Home, Student, Exam, Result, Grievance Redressal Tickets, Forms, Suraksha)
  - Right: User avatar with hover dropdown (Change Password, Logout)
- **Hover-based mega/compact dropdowns** for each tab with all specified sub-items
- **Mobile/Tablet**: Hamburger menu → accordion-style expandable menu with tap interactions

## Phase 3: Dashboard (Default Landing Page)

- **Masonry grid layout** with glass cards
  - Welcome card
  - Fee details card
  - Suraksha status card
  - Alerts summary card
- Cards adapt height naturally (no forced equal sizing)

## Phase 4: Home Section Pages

- **Alerts** — list view of notifications/alerts
- **Payment Requests** — table/list of pending payments
- **Update Contact Info** — form to view/edit contact details
- **Reports** — summary/report view

## Phase 5: Student Section (4 items only)

- **My Profile** — student info display
- **Course / Semester Exam Registration** — registration view
- **My Fees** — fee breakdown and status
- **My Certificates** — list of available certificates

## Phase 6: Exam Section

- **Examinations** — exam schedule/details
- **Eligibility** — eligibility status view
- **Project Work** — project submission/status
- **First Chance Certificate Request** — request form
- **Reports** — exam-related reports

## Phase 7: Result Section

- **Semester Grade Card** — grade display
- **Pending Results** — awaiting results view
- **Exam Grade Change Request** — request form
- **Request Low Pass Grade** — request form
- **Reports** — result reports

## Phase 8: Grievance Redressal Tickets

- **My Tickets** — list of submitted tickets with status
- **Create New Grievance Ticket** — ticket submission form
- **Reports** — ticket reports

## Phase 9: Forms & Suraksha

- **Forms**: List Forms view + Reports
- **Suraksha**: Suraksha Profile, Claims, Reports

## Design Rules (Applied Everywhere)

- All inner pages use a single centered content container wrapped in a glass card
- Existing forms, tables, filters, workflows remain functionally unchanged — only spacing, typography, color polish, and card styling applied
- Fully responsive: desktop hover dropdowns → mobile tap-expandable accordion menus
- Spacious layout with generous white space, minimal borders

