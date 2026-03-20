# AttendEase — Student Attendance Management System

A complete React + Vite + Tailwind CSS attendance management system using browser LocalStorage.

## Features

- **Dashboard** — live stats, today's attendance summary, today's schedule
- **Students** — add, edit, delete students with search & course filter
- **Mark Attendance** — toggle present/absent per student per date, bulk mark all
- **Reports** — student-wise attendance % with progress bars; date-wise status view
- **Schedule** — add/remove lectures with subject, teacher, date, time, course, room

## Quick Start

### Prerequisites
- Node.js 18+ installed — https://nodejs.org

### Steps

```bash
# 1. Enter the project folder
cd attendease

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
attendease/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sidebar (desktop) + top bar (mobile)
│   │   ├── StudentForm.jsx     # Add/Edit student modal
│   │   ├── StudentList.jsx     # Student table with search/filter
│   │   ├── AttendanceTable.jsx # Mark attendance UI
│   │   └── LectureForm.jsx     # Add lecture modal
│   ├── pages/
│   │   ├── Dashboard.jsx       # Home with stats & summary cards
│   │   ├── Students.jsx        # Student management page
│   │   ├── Attendance.jsx      # Attendance marking page
│   │   ├── Reports.jsx         # Attendance reports page
│   │   └── Schedule.jsx        # Lecture scheduler page
│   ├── context/
│   │   └── AppContext.jsx      # Global refresh state
│   ├── utils/
│   │   └── localStorage.js     # All data read/write helpers + seed data
│   ├── App.jsx                 # Root component + routing
│   ├── main.jsx                # React entry point
│   └── index.css               # Tailwind + custom component classes
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Data Storage (LocalStorage Keys)

| Key             | Description                        |
|-----------------|------------------------------------|
| `ae_students`   | Array of student objects           |
| `ae_attendance` | Array of attendance records        |
| `ae_lectures`   | Array of lecture/schedule entries  |

### Student object
```json
{ "id": "S101", "name": "Rahul Sharma", "course": "BSc IT", "email": "rahul@example.com", "phone": "9876543210" }
```

### Attendance record
```json
{ "date": "2026-03-16", "studentId": "S101", "status": "Present" }
```

### Lecture object
```json
{ "id": 1, "subject": "React", "teacher": "Mr. Sharma", "date": "2026-03-16", "time": "10:00", "course": "BSc IT", "room": "Room 101" }
```

## Tech Stack

- **React 18** — UI library
- **Vite 5** — build tool & dev server
- **Tailwind CSS 3** — utility-first styling
- **React Router v6** — client-side routing
- **Lucide React** — icons
- **Browser LocalStorage** — data persistence (no backend needed)

## Demo Data

On first load, 6 sample students, 3 sample lectures, and today's attendance are automatically seeded.
To reset all data: open browser DevTools → Application → Local Storage → clear all `ae_*` keys, then refresh.
