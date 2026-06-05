# TeamFlow — Project Management App

A Material Design 3 team project management tool built with **React + Vite**.

## Features

- 🔐 **Login / Signup** — Beautiful split-screen auth with validation
- 📊 **Dashboard** — KPI stats, project overview, My Tasks panel
- 🗂️ **Projects** — Grid view + per-project Kanban board (To Do / In Progress / Done / Blocked)
- ➕ **Add Project** — Full project creation with icon/color picker, member selection
- ✅ **All Tasks** — Filterable table with search, priority, status, assignee filters
- 👥 **Team** — Per-member stats and completion rates
- 📅 **Calendar** — Upcoming deadlines with urgency indicators
- 🔔 **Notifications** — Real-time notification drawer with unread badge
- ➕ **New Task** — Full creation form with assignee, due date, duration, priority, tags
- 🔍 **Task Detail** — View full details, change status, delete task
- 👤 **Profile Page** — Edit profile, view stats, projects, recent tasks
- ⚙️ **Settings** — Notifications, appearance, privacy, integrations, danger zone

## Project Structure

```
teamflow/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx                    # Root with auth + routing logic
    ├── index.css                  # Global MD3 styles
    ├── data/constants.js          # Seed data, helpers
    ├── hooks/useStore.js          # Central state
    └── components/
        ├── UI.jsx                 # Shared primitives
        ├── AuthPages.jsx          # Login + Signup pages
        ├── NavRail.jsx            # Navigation rail
        ├── TopBar.jsx             # App bar
        ├── NotificationDrawer.jsx
        ├── TaskDetailModal.jsx
        ├── NewTaskModal.jsx
        ├── ProjectModal.jsx       # Add/edit project
        ├── ProfilePage.jsx        # User profile
        ├── SettingsPage.jsx       # App settings
        ├── TaskCard.jsx
        ├── Dashboard.jsx
        ├── ProjectsGrid.jsx
        ├── KanbanBoard.jsx
        ├── TasksTable.jsx
        ├── TeamView.jsx
        └── CalendarView.jsx
```

## Getting Started

```bash
npm install
npm run dev
# Open http://localhost:5173
# Use any email + password to log in (demo mode)
```

## Build

```bash
npm run build
npm run preview
```

## Tech Stack

- **React 18** + **Vite 5**
- **Material Design 3** via pure CSS (no MUI)
- **Google Sans** + **Material Symbols Rounded** icons
- Zero external UI dependencies

