# Folder Structure

## Project Organization

The project is organized into separate frontend and backend folders for clear separation of concerns.

```
testhub/
├── frontend/              # React frontend application
│   ├── src/              # Source code
│   ├── public/           # Static assets
│   ├── node_modules/     # Frontend dependencies
│   ├── package.json      # Frontend package config
│   └── ...               # Frontend config files
│
├── backend/              # Backend API (to be implemented)
│   └── README.md         # Backend documentation
│
├── brain/                # Project documentation
│   ├── architecture.md
│   ├── data-models.md
│   ├── folder-structure.md
│   ├── project-overview.md
│   ├── ui-design.md
│   └── workflow.md
│
├── package.json          # Root workspace config
└── README.md             # Main project README
```

## Frontend Structure

```
frontend/
├── src/
│   ├── components/       # Reusable UI components
│   ├── context/         # State management (Context API)
│   ├── data/            # Mock data
│   ├── pages/           # Page components
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Frontend dependencies
```

## Backend Structure

```
backend/
└── README.md            # Placeholder for future backend
```

## Separation of Concerns

- **Frontend**: Completely independent, uses localStorage
- **Backend**: Separate folder, ready for implementation
- **No Connection**: Frontend and backend are not connected yet
- **Documentation**: Centralized in `/brain` folder

## Running the Application

### Frontend Only
```bash
cd frontend
npm install
npm run dev
```

### From Root
```bash
npm run dev  # Runs frontend dev server
```

## Future Integration

When backend is ready:
1. Backend will have its own `package.json` and dependencies
2. Frontend will be updated to call backend APIs
3. Both can run independently or together
4. API endpoints will be defined in backend

