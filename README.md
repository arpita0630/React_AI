# 🏛️ Aavedan-Setu (आवेदन-सेतु)
### *Unified Public Grievance Redressal & Government Schemes Platform*

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.x-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.style=for-the-badge)

---

## 📌 Overview

**Aavedan-Setu** is a modern, citizen-centric web application designed to bridge the gap between Indian citizens and public governance. It offers a seamless portal for filing public grievances, tracking complaint statuses in real-time, discovering government welfare schemes, and leveraging AI to draft official complaint documentation.

Built with **React 18**, **Tailwind CSS v4**, **Framer Motion**, and **Chart.js**, the application provides a premium glassmorphic user interface tailored for all screen sizes (laptops, tablets, and mobile devices).

---

## ✨ Key Features

### 📊 1. Citizen Analytics Dashboard
- **Real-Time Stat Cards**: Live counts for total, pending, under-review, and resolved grievances with color-coded visual metrics.
- **Interactive Visualizations**: Status distribution Doughnut charts and monthly trend Bar charts powered by Chart.js.
- **Quick Action Launchpad**: One-click navigation to file new grievances, explore welfare schemes, view alerts, and track existing requests.
- **Recent Activity Feed**: Compact list of recent complaints with instant status badges.

### 📝 2. Public Grievance Management System
- **Comprehensive Filing**: Submit complaints with detailed category tagging, department mapping, location parameters, and image attachments.
- **Timeline Tracking**: Step-by-step visual timeline tracking grievance lifecycle from submission to resolution.
- **Advanced Filtering & Search**: Instant searching with debounced inputs, status dropdowns, priority tags, and sorting controls.
- **Owner Operations**: Citizens can edit active submissions, delete drafts, or review detailed status logs.

### 📜 3. Welfare Scheme Discovery Engine
- **Searchable Directory**: Browse central and state welfare initiatives across Education, Agriculture, Healthcare, Housing, and Employment.
- **Multi-Parametric Filters**: Filter schemes by Department, Indian State/UT, and Category.
- **Detailed Scheme Insights**: Dedicated views explaining eligibility criteria, required documents, benefit structure, and direct application links.

### 🤖 4. AI-Powered Grievance Assistant
- **Floating Intelligent Assistant**: Integrated AI chatbot assisting citizens in structuring complaints accurately.
- **Official Email Draft Preview**: Converts casual text into formal grievance emails formatted for government dispatch.
- **Interactive Prompts**: Preset guidance for municipal, electricity, water, and road infrastructure issues.

### 🔔 5. Notifications & Alerts Center
- **Categorized Inbox**: Filter notifications by All or Unread items.
- **Type-Based Visual Cues**: Custom color-coded indicators for status updates, system announcements, verification notices, and document requests.
- **Batch Actions**: Mark individual items as read or clear all pending notifications in one click.

---

## 🎨 Color Coding & Design System

Aavedan-Setu uses a curated multi-tier color system matching national branding while giving distinct visual identity to every module:

| Module / Component | Color Identity | Visual Treatment |
| :--- | :--- | :--- |
| **Brand Base** | 🟠 Amber & Gold (`#d97706`) | Indian emblem accents, hero gradients & glass cards |
| **Dashboard** | 🔷 Sky (`#0ea5e9`) | Bright blue active highlights & statistical widgets |
| **Create Complaint** | 🟧 Orange (`#ea580c`) | Vibrant action buttons & file dropzones |
| **My Complaints** | 🟣 Violet (`#7c3aed`) | Purple complaint badges, timeline nodes & card borders |
| **All Complaints** | 🟦 Indigo (`#4f46e5`) | Monospace ID tags & department indicators |
| **Welfare Schemes** | 🟢 Emerald & Teal (`#059669`) | Green department pills & region tags |
| **Notifications** | 🌹 Rose (`#e11d48`) | Red pulse dots, unread badges & alert tabs |
| **Profile & Security**| 🩵 Teal (`#0d9488`) | Teal verification highlights & user credentials |

---

## 🛠️ Tech Stack

- **Frontend Core**: React 18 (Hooks, Context API)
- **Build Tool & Server**: Vite 5
- **Styling**: Vanilla CSS3 + Tailwind CSS v4 (`@theme` variables, backdrop blur, custom glassmorphism)
- **Animations**: Framer Motion 11 (Staggered list entry, slide-in drawers, spring transitions)
- **Data Visualization**: Chart.js & React-Chartjs-2
- **Icons**: React Icons (`hi2` Heroicons v2, Lucide Feather icons)
- **Notifications**: React Toastify

---

## 📁 Project Structure

```text
React_AI/
├── README.md
└── frontend/
    ├── public/
    │   ├── favicon.svg
    │   └── logo.png
    ├── src/
    │   ├── assets/              # Branding logo, map background, card samples
    │   ├── components/
    │   │   ├── layout/          # Navbar, Sidebar, Footer, FloatingAI, NotificationBell
    │   │   └── MapPicker.jsx    # Interactive map selection helper
    │   ├── context/
    │   │   └── AuthContext.jsx  # Authentication state & localStorage provider
    │   ├── data/                # Mock datasets for complaints, schemes, users, notifications
    │   ├── hooks/               # Custom React hooks (useComplaints, useSchemes, useNotifications)
    │   ├── pages/
    │   │   ├── Complaint/       # ComplaintList, MyComplaints, ComplaintDetail, CreateComplaint, EditComplaint
    │   │   ├── Dashboard/       # Main citizen analytics view & Chart cards
    │   │   ├── GovernmentSchemes/ # Scheme directory & detailed breakdown
    │   │   ├── Landing/         # Public hero section, feature showcase & stats
    │   │   ├── Login/           # Citizen sign-in portal
    │   │   ├── Notifications/   # Interactive notification center
    │   │   ├── Profile/         # User information, document verification & password update
    │   │   └── Register/        # Citizen registration workflow
    │   ├── services/            # Decoupled mock storage services (auth, complaint, scheme, location, AI)
    │   ├── utils/               # Formatting helpers, status mappings, state data
    │   ├── App.jsx              # Routing structure & layered vignette background wrapper
    │   ├── index.css            # Global CSS tokens, keyframes, scrollbar & glass styles
    │   └── main.jsx             # React DOM entry point
    ├── package.json
    └── vite.config.js
```

---

## 🚀 Getting Started

Follow these steps to run the application locally on your machine.

### Prerequisites

Ensure you have **Node.js** (v18.0 or higher) and **npm** installed:
```bash
node -v
npm -v
```

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/arpita0630/React_AI.git
   cd React_AI/frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   Open your browser and visit: `http://localhost:5173` (or the port specified in terminal).

---

## 📱 Responsiveness & Accessibility

- **Mobile-First Layout**: Adaptive Flexbox and CSS Grid breakpoints (`sm`, `md`, `lg`, `xl`) ensure fluid rendering across mobile phones, tablets, and widescreen displays.
- **Glassmorphic Depth**: Backdrop filters, multi-layered ambient glow vignettes, and subtle drop shadows provide high readability without straining the eyes.
- **Decoupled Offline Engine**: Runs seamlessly out of the box using `localStorage` persistence and simulated state delay, requiring no active backend server installation for demonstration.

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

---

<p center="true">
  Made with ❤️ for Citizen Empowerment & Public Governance
</p>