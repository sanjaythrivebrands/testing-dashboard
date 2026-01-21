# Testing Dashboard - Complete Setup Guide

## 🎯 Overview

A full-stack bug tracking and project management system with role-based access control.

### Features
- ✅ User authentication (JWT)
- ✅ Role-based access (Admin, Tester, Developer)
- ✅ Project management
- ✅ Issue/bug tracking
- ✅ Email-based assignment
- ✅ Dashboard & reports
- ✅ Export to Excel/CSV/PDF

---

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js** v18+ installed
- **MongoDB** installed (local or MongoDB Atlas account)
- **npm** or **yarn** package manager
- A code editor (VS Code recommended)

---

## 🚀 Quick Start

### 1. Clone/Navigate to Project
```bash
cd testing-dashboard
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Configure Environment
Create a `.env` file in the `backend` folder (copy from `env.example`):

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/testing-dashboard
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

**Important:** Change `JWT_SECRET` to a random secure string in production!

#### Start MongoDB
If using local MongoDB:
```bash
# Windows
mongod

# Mac/Linux
sudo mongod
```

Or use **MongoDB Atlas** (cloud):
1. Create free account at mongodb.com/atlas
2. Create cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

#### Run Backend
```bash
# Development mode (auto-reload)
npm run dev

# Production mode
npm start
```

Backend runs on: `http://localhost:5000`

### 3. Frontend Setup

Open a **new terminal** window:

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Configure Environment
Create a `.env` file in the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

#### Run Frontend
```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## 👤 Creating First Admin User

### Option 1: Via API (Postman/curl)
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "password123",
    "role": "Admin"
  }'
```

### Option 2: Via Frontend
1. Go to http://localhost:5173/register
2. Fill in details
3. Select "Admin" as role
4. Click Register

---

## 🔑 User Roles Explained

### Admin
- **Access**: Everything
- **Can Do**:
  - See all projects from all users
  - See all issues/bugs from all users
  - Create/edit/delete any project
  - Create/edit/delete any issue
  - Manage all data

### Tester
- **Access**: Own projects and issues
- **Can Do**:
  - Create new projects
  - Add bugs/issues to projects
  - Assign issues to developers (by email)
  - Edit/delete their own projects and issues
  - View only their created content

### Developer
- **Access**: Assigned issues only
- **Can Do**:
  - View issues assigned to their email
  - Update status of assigned issues
  - Add comments/updates to assigned issues
  - **Cannot**: Create projects or issues

---

## 📱 Using the System

### Tester Workflow
1. **Register/Login** as Tester
2. **Create Project**:
   - Go to Projects page
   - Click "+ Add New Project"
   - Enter project details
3. **Add Issue/Bug**:
   - Open a project
   - Click "+ Add New Issue"
   - Fill bug details
   - Enter developer's email in "Inform To" field
   - Submit
4. **Track Progress**: View dashboard for statistics

### Developer Workflow
1. **Register/Login** with email used in assignments
2. **View Assigned Bugs**: Dashboard shows only issues where "Inform To" = your email
3. **Update Status**:
   - Click on issue
   - Change status: Open → In Progress → Resolved → Closed
   - Add comments in "Project Holder Update"
4. **Close Issue**: Status automatically set closeDate

### Admin Workflow
1. **Login** as Admin
2. **Monitor Everything**:
   - See all projects from all users
   - See all issues from all users
3. **Manage**: Full CRUD on any resource

---

## 🔧 API Testing

### Test Backend is Running
```bash
curl http://localhost:5000/
```

Expected response:
```json
{
  "success": true,
  "message": "Testing Dashboard API",
  "version": "1.0.0"
}
```

### Test Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "Tester"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error
**Problem**: `MongoNetworkError: connect ECONNREFUSED`

**Solution**:
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in backend `.env`
- For Atlas, verify connection string and IP whitelist

### Port Already in Use
**Problem**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### CORS Errors
**Problem**: Browser shows CORS policy error

**Solution**:
- Verify `CORS_ORIGIN` in backend `.env` matches frontend URL
- Default: `http://localhost:5173`

### API not connecting
**Problem**: Frontend shows "Failed to fetch"

**Solution**:
- Check backend is running on port 5000
- Verify `VITE_API_URL` in frontend `.env`
- Check browser console for errors

---

## 📦 Production Deployment

### Backend Deployment (Example: Heroku)

1. **Prepare**:
```bash
# In backend folder, ensure package.json has start script
"scripts": {
  "start": "node server.js"
}
```

2. **Deploy**:
```bash
heroku create your-app-name
heroku config:set MONGODB_URI=your-atlas-connection-string
heroku config:set JWT_SECRET=your-secret-key
heroku config:set NODE_ENV=production
git push heroku main
```

3. **Update Frontend `.env`**:
```env
VITE_API_URL=https://your-app-name.herokuapp.com/api
```

### Frontend Deployment (Example: Vercel)

1. **Build**:
```bash
cd frontend
npm run build
```

2. **Deploy**:
```bash
npm i -g vercel
vercel --prod
```

3. **Configure**:
- Add environment variable `VITE_API_URL` in Vercel dashboard
- Point to your backend URL

---

## 📁 Project Structure

```
testing-dashboard/
├── backend/
│   ├── config/          # Database config
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth & authorization
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── utils/           # Helper functions
│   ├── .env             # Environment variables
│   ├── server.js        # Entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # React Context (state)
│   │   ├── pages/       # Page components
│   │   ├── services/    # API service layer
│   │   ├── types/       # TypeScript types
│   │   └── App.tsx      # Main app component
│   ├── .env             # Environment variables
│   └── package.json
│
├── SETUP.md             # This file
└── README.md
```

---

## 🎓 Example Usage Scenario

### Scenario: E-Commerce Bug Tracking

1. **Admin** creates admin account
2. **Tester (Sarah)** registers, creates project "E-Commerce Platform"
3. **Tester (Sarah)** finds bug:
   - Module: Checkout
   - Problem: Payment not working
   - Assigns to: `john@dev.com`
4. **Developer (John)** logs in with `john@dev.com`
5. **John** sees the bug, changes status to "In Progress"
6. **John** fixes it, updates status to "Resolved"
7. **Admin** reviews and closes the issue

---

## 📞 Support & Documentation

- **Backend API Docs**: `backend/README_API.md`
- **Project Architecture**: `brain/architecture.md`
- **Data Models**: `brain/data-models.md`
- **Workflows**: `brain/workflow.md`

---

## 🔐 Security Notes

**Production Checklist**:
- ✅ Change `JWT_SECRET` to random secure string
- ✅ Use MongoDB Atlas (not local DB)
- ✅ Enable HTTPS
- ✅ Set `NODE_ENV=production`
- ✅ Use strong passwords
- ✅ Whitelist MongoDB Atlas IPs
- ✅ Keep dependencies updated

---

## 📈 Next Steps

After setup:
1. Create admin account
2. Register test users (Tester, Developer)
3. Create a test project
4. Add some test issues
5. Test the workflow
6. Explore reports and export features

---

**🎉 You're all set! Happy bug tracking!**
