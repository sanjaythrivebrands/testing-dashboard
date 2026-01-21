# Architecture

## State Management
- React Context API (`AppContext`)
- Centralized state for:
  - Projects list
  - Issues list
  - Current selected project
  - User role (Tester/Project Handler)
- LocalStorage persistence for all data

## Component Structure
```
App
├── AppProvider (Context)
├── DataInitializer
└── AppRoutes
    ├── ProjectSelection
    ├── ProjectDashboard
    │   └── IssueDetailDrawer
    └── AddTestPage
```

## Key Components
- **GlassCard**: Reusable glassmorphism card with hover effects
- **StatusBadge**: Animated status indicator with color coding
- **KPICard**: Dashboard metric card with count-up animation
- **FilterBar**: Multi-filter component for issues
- **Modal**: Reusable modal/dialog component
- **Button**: Styled button with variants
- **IssueDetailDrawer**: Slide-in drawer for issue details

## Routing
- `/` - Project Selection
- `/project/:projectId` - Project Dashboard
- `/add-test` - Add Test/Bug Page

## Data Flow
1. Data initialized from localStorage on app load
2. Mock data auto-loaded if localStorage is empty
3. All CRUD operations update Context state
4. Context automatically persists to localStorage
5. Components re-render on state changes

