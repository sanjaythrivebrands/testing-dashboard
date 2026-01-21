# Project Testing & Defect Tracking Portal

A modern QA testing and project management SaaS platform with separate frontend and backend codebases.

## Project Structure

```
testhub/
├── frontend/          # React frontend application
├── backend/           # Backend API (to be implemented)
├── brain/             # Project documentation and knowledge base
└── README.md          # This file
```

## Frontend

The frontend is a React application built with TypeScript, Tailwind CSS, and Framer Motion.

**See [frontend/README.md](./frontend/README.md) for frontend-specific documentation.**

### Quick Start (Frontend)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Or from the root:

```bash
npm run dev
```

## Backend

The backend API is not yet implemented. See [backend/README.md](./backend/README.md) for details.

## Documentation

Project documentation is stored in the `/brain` folder:
- `project-overview.md` - Project overview and purpose
- `data-models.md` - Data structure definitions
- `workflow.md` - User workflows
- `architecture.md` - System architecture
- `ui-design.md` - UI/UX guidelines

## Development

### Frontend Development

The frontend is currently independent and uses localStorage for data persistence. You can work on the frontend without any backend connection.

```bash
cd frontend
npm run dev
```

### Backend Development

Backend folder is ready for implementation. Once ready, it will provide:
- RESTful API endpoints
- Database integration
- Authentication & authorization
- Real-time updates

## License

MIT
