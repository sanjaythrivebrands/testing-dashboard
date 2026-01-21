# Testing Dashboard - Backend API

Backend API for Project Testing & Defect Tracking Portal built with Node.js, Express, and MongoDB.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `env.example`):
```bash
cp env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/testing-dashboard
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

5. Start MongoDB (if running locally):
```bash
mongod
```

6. Start the server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

---

## 📋 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
Most endpoints require authentication. Include JWT token in headers:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Auth Endpoints

### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Tester"  // Admin | Tester | Developer
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Tester",
    "token": "jwt_token_here"
  }
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

---

## 📁 Project Endpoints

### Get All Projects
```http
GET /api/projects
Authorization: Bearer <token>
```
- **Admin**: Gets all projects
- **Tester**: Gets their own projects
- **Developer**: Gets their own projects

### Get Single Project
```http
GET /api/projects/:id
Authorization: Bearer <token>
```

### Create Project
```http
POST /api/projects
Authorization: Bearer <token>
Content-Type: application/json

{
  "projectName": "E-Commerce Platform",
  "description": "Main shopping application",
  "owner": "John Doe"
}
```
**Allowed Roles:** Admin, Tester

### Update Project
```http
PUT /api/projects/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "projectName": "Updated Name",
  "description": "Updated description"
}
```

### Delete Project
```http
DELETE /api/projects/:id
Authorization: Bearer <token>
```

### Get Project Statistics
```http
GET /api/projects/:id/stats
Authorization: Bearer <token>
```

---

## 🐛 Issue Endpoints

### Get All Issues
```http
GET /api/issues
Authorization: Bearer <token>
```
- **Admin**: Gets all issues
- **Tester**: Gets their created issues
- **Developer**: Gets issues assigned to their email

### Get Issues by Project
```http
GET /api/issues/project/:projectId
Authorization: Bearer <token>
```

### Get Single Issue
```http
GET /api/issues/:id
Authorization: Bearer <token>
```

### Create Issue
```http
POST /api/issues
Authorization: Bearer <token>
Content-Type: application/json

{
  "projectId": "project_id_here",
  "testDate": "2024-01-21",
  "moduleName": "Checkout",
  "problemName": "Payment not working",
  "explainProblem": "Detailed explanation...",
  "problemType": "Backend",
  "problemValid": true,
  "informedTo": "developer@example.com",
  "informDate": "2024-01-21",
  "solvingStatus": "Open",
  "repeatedProblem": false,
  "visibility": "Overall",
  "projectHolderUpdate": ""
}
```
**Allowed Roles:** Admin, Tester

### Update Issue
```http
PUT /api/issues/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "solvingStatus": "In Progress",
  "projectHolderUpdate": "Working on it..."
}
```
**Permissions:**
- **Admin**: Can update all fields
- **Tester**: Can update their own issues (all fields)
- **Developer**: Can update assigned issues (only status and projectHolderUpdate)

### Delete Issue
```http
DELETE /api/issues/:id
Authorization: Bearer <token>
```

### Get Dashboard Statistics
```http
GET /api/issues/stats/dashboard
Authorization: Bearer <token>
```

---

## 🔑 Role-Based Access Control

### Admin
- Full access to all projects and issues
- Can create, update, delete any resource
- Sees all data across the system

### Tester
- Can create projects
- Can create and manage issues in their projects
- Sees only their own projects and issues
- Can assign issues to developers via email

### Developer
- Can view issues assigned to their email
- Can update status and add comments on assigned issues
- Cannot create projects or issues
- Limited to issues where `informedTo` matches their email

---

## 📊 Data Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'Admin' | 'Tester' | 'Developer',
  createdAt: Date
}
```

### Project
```javascript
{
  projectName: String,
  description: String,
  owner: String,
  createdBy: ObjectId (ref: User),
  createdAt: Date
}
```

### Issue
```javascript
{
  projectId: ObjectId (ref: Project),
  testDate: Date,
  moduleName: String,
  problemName: String,
  explainProblem: String,
  problemType: 'Data' | 'Frontend' | 'Backend' | 'Filter' | 'API' | 'Other',
  problemValid: Boolean,
  informedTo: String (email),
  informDate: Date,
  closeDate: Date,
  solvingStatus: 'Open' | 'In Progress' | 'Resolved' | 'Closed',
  repeatedProblem: Boolean,
  visibility: 'Overall' | 'Separate',
  projectHolderUpdate: String,
  createdBy: ObjectId (ref: User)
}
```

---

## 🛠️ Technology Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

---

## 📝 Error Responses

All errors follow this format:
```json
{
  "success": false,
  "message": "Error message here"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based authorization
- Input validation
- CORS protection
- Email normalization for case-insensitive lookups

---

## 📦 Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── projectController.js # Project CRUD
│   └── issueController.js   # Issue CRUD
├── middleware/
│   └── auth.js              # JWT & role authorization
├── models/
│   ├── User.js              # User schema
│   ├── Project.js           # Project schema
│   └── Issue.js             # Issue schema
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── projectRoutes.js     # Project endpoints
│   └── issueRoutes.js       # Issue endpoints
├── utils/
│   └── generateToken.js     # JWT token generation
├── .gitignore
├── env.example              # Environment template
├── package.json
├── README.md
└── server.js                # Entry point
```

---

## 🧪 Testing

You can test the API using:
- **Postman** - Import endpoints
- **Thunder Client** (VS Code extension)
- **curl** commands

Example curl:
```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get projects (with token)
curl http://localhost:5000/api/projects \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🚀 Deployment

### MongoDB Atlas (Cloud Database)
1. Create account at mongodb.com/atlas
2. Create cluster and get connection string
3. Update `MONGODB_URI` in `.env`

### Hosting Options
- **Heroku**
- **DigitalOcean**
- **AWS EC2**
- **Vercel** (serverless)
- **Railway**

---

## 📞 Support

For issues or questions, please contact the development team.

## 📄 License

MIT