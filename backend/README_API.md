# Testing Dashboard Backend API

## Quick Start

```bash
cd backend
npm install
cp env.example .env  # Configure your environment
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Projects
- `GET /api/projects` - Get all projects (role-based)
- `POST /api/projects` - Create project (Admin/Tester only)
- `GET /api/projects/:id` - Get single project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `GET /api/projects/:id/stats` - Get project statistics

### Issues
- `GET /api/issues` - Get all issues (role-based filtering)
- `POST /api/issues` - Create issue (Admin/Tester only)
- `GET /api/issues/project/:projectId` - Get project issues
- `GET /api/issues/:id` - Get single issue
- `PUT /api/issues/:id` - Update issue
- `DELETE /api/issues/:id` - Delete issue
- `GET /api/issues/stats/dashboard` - Dashboard statistics

## Role-Based Access

**Admin**: Full access to everything
**Tester**: Create projects/issues, see own data
**Developer**: See assigned issues only (by email)

## Tech Stack

Node.js, Express, MongoDB, JWT, bcryptjs
