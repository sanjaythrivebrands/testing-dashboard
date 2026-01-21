# Frontend - Project Testing & Defect Tracking Portal

React frontend application for the Project Testing & Defect Tracking Portal.

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router** for navigation
- **React Context API** for state management
- **LocalStorage** for data persistence (no backend connection)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── FilterBar.tsx
│   │   ├── GlassCard.tsx
│   │   ├── IssueDetailDrawer.tsx
│   │   ├── KPICard.tsx
│   │   ├── Modal.tsx
│   │   └── StatusBadge.tsx
│   ├── context/            # State management
│   │   └── AppContext.tsx
│   ├── data/               # Mock data
│   │   └── mockData.ts
│   ├── pages/              # Page components
│   │   ├── AddTestPage.tsx
│   │   ├── ProjectDashboard.tsx
│   │   └── ProjectSelection.tsx
│   ├── types/              # TypeScript types
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/                 # Static assets
├── index.html
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

## Features

### 🎯 Core Functionality

- **Project Management**: Create and manage multiple projects
- **Issue Tracking**: Log and track bugs/issues per project
- **Role-Based Access**: Tester and Project Handler roles with different permissions
- **Status Workflow**: Open → In Progress → Resolved → Closed
- **Advanced Filtering**: Filter by module, problem type, and status
- **Search**: Search issues by problem name or module

### 🎨 UI/UX

- Dark futuristic theme with glassmorphism effects
- Smooth animations using Framer Motion
- Status color coding:
  - Open → Red
  - In Progress → Amber
  - Resolved → Blue
  - Closed → Green
- Responsive design

## Data Persistence

Currently, all data is stored in browser **localStorage**. The frontend is completely independent and does not require a backend connection.

Mock data is automatically initialized on first load.

## Pages

### Project Selection (`/`)
- View all projects
- Create new projects
- See project statistics
- Toggle between Tester and Project Handler roles

### Project Dashboard (`/project/:projectId`)
- View all issues for a project
- KPI cards with statistics
- Filter and search issues
- Click issues to view details

### Add Test/Bug (`/add-test`)
- Comprehensive form to add new issues
- Only accessible to Testers
- All required fields with validation

## Components

### Reusable Components

- **GlassCard**: Glassmorphism card with hover effects
- **StatusBadge**: Animated status indicator
- **KPICard**: Dashboard metric card
- **FilterBar**: Multi-filter component
- **Modal**: Reusable modal/dialog
- **Button**: Styled button with variants
- **IssueDetailDrawer**: Slide-in drawer for issue details

## State Management

Uses React Context API (`AppContext`) for:
- Projects list
- Issues list
- Current selected project
- User role (Tester/Project Handler)

All state is automatically persisted to localStorage.

## Future Backend Integration

When the backend is ready, you'll need to:
1. Replace localStorage calls with API calls
2. Add API service layer
3. Update Context to use async operations
4. Add error handling and loading states

The current architecture is designed to make this transition smooth.

## License

MIT

