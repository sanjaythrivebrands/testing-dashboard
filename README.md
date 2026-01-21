# Project Testing & Defect Tracking Portal

A modern full-stack bug tracking and project management system with role-based access control, built with React, Node.js, Express, and MongoDB.

## ✨ Features

- 🔐 **User Authentication** - JWT-based secure authentication
- 👥 **Role-Based Access** - Admin, Tester, Developer roles
- 📋 **Project Management** - Create and manage multiple projects
- 🐛 **Bug Tracking** - Add, track, and manage issues
- 📧 **Email Assignment** - Assign bugs to developers via email
- 📊 **Dashboard & Reports** - Real-time statistics and insights
- 📤 **Export** - Excel, CSV, PDF report generation
- 🎨 **Modern UI** - Beautiful glassmorphic design with animations

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm/yarn

### Installation

1. **Clone the repository**
```bash
cd testing-dashboard
```

2. **Setup Backend**
```bash
cd backend
npm install
# Create .env file (see SETUP.md)
npm run dev
```

3. **Setup Frontend** (new terminal)
```bash
cd frontend
npm install
# Create .env file (see SETUP.md)
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

**📖 For detailed setup instructions, see [SETUP.md](./SETUP.md)**

## 👥 User Roles

### Admin
- Full access to all projects and issues
- Can manage any resource
- System-wide visibility

### Tester
- Create projects
- Add and manage bugs
- Assign issues to developers
- View own projects only

### Developer
- View issues assigned to their email
- Update status and add comments
- Cannot create projects or issues

## 📁 Project Structure

```
testing-dashboard/
├── backend/          # Node.js + Express + MongoDB API
├── frontend/         # React + TypeScript + Tailwind UI
├── brain/            # Project documentation
├── SETUP.md          # Detailed setup guide
└── README.md         # This file
```

## Frontend

The frontend is a React application built with TypeScript, Tailwind CSS, and Framer Motion.

**See [frontend/README.md](./frontend/README.md) for frontend-specific documentation.**

## Backend

The backend is a RESTful API built with Node.js, Express, and MongoDB.

**See [backend/README_API.md](./backend/README_API.md) for API documentation.**

## 🛠️ Tech Stack

### Frontend
- React 19 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs
- CORS

## 📖 Documentation

- **[SETUP.md](./SETUP.md)** - Complete setup guide
- **[backend/README_API.md](./backend/README_API.md)** - API documentation
- **brain/** - Project architecture and workflows

## 🧪 Testing

### Create Test Accounts

**Admin**:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@test.com","password":"password123","role":"Admin"}'
```

**Tester**:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Tester","email":"tester@test.com","password":"password123","role":"Tester"}'
```

**Developer**:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Developer","email":"dev@test.com","password":"password123","role":"Developer"}'
```

## 🎯 Usage Example

1. **Tester** creates project "E-Commerce Platform"
2. **Tester** adds bug: "Checkout not working"
3. **Tester** assigns to `developer@company.com`
4. **Developer** logs in, sees assigned bug
5. **Developer** updates status to "In Progress"
6. **Developer** fixes and marks "Resolved"
7. **Admin** reviews and closes issue

## 🚀 Deployment

### Backend (Heroku)
```bash
cd backend
heroku create
heroku config:set MONGODB_URI=your_atlas_uri
heroku config:set JWT_SECRET=your_secret
git push heroku main
```

### Frontend (Vercel)
```bash
cd frontend
npm run build
vercel --prod
```

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Please read the documentation in `/brain` folder for architecture details.

---

**Made with ❤️ for better bug tracking**
