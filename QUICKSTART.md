# 🚀 Quick Start Guide

## Get Running in 5 Minutes

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Create Backend .env File
Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/testing-dashboard
JWT_SECRET=my-super-secret-key-12345
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

### Step 3: Start MongoDB
```bash
# Make sure MongoDB is running
mongod
```

**Don't have MongoDB?** Use MongoDB Atlas (free cloud):
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Replace `MONGODB_URI` in `.env`

### Step 4: Start Backend
```bash
# In backend folder
npm run dev
```

You should see: ✅ MongoDB Connected & 🚀 Server running on port 5000

### Step 5: Install Frontend Dependencies (New Terminal)
```bash
cd frontend
npm install
```

### Step 6: Create Frontend .env File
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 7: Start Frontend
```bash
# In frontend folder
npm run dev
```

### Step 8: Open Browser
Go to: http://localhost:5173

### Step 9: Register First User
1. Click "Register here"
2. Fill details:
   - Name: Admin User
   - Email: admin@test.com
   - Password: password123
   - Role: **Admin**
3. Click "Register"

### Step 10: Create Test Project
1. Go to Projects
2. Click "+ Add New Project"
3. Create a test project

### Step 11: Add Test Issue
1. Open your project
2. Click "+ Add New Issue"
3. Fill bug details
4. Enter a developer email in "Inform To"
5. Submit

### 🎉 Done! You're ready to use the system!

---

## Creating Multiple Test Users

### Create Tester
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Sarah Tester",
    "email":"sarah@test.com",
    "password":"password123",
    "role":"Tester"
  }'
```

### Create Developer
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Developer",
    "email":"john@test.com",
    "password":"password123",
    "role":"Developer"
  }'
```

---

## Test the Workflow

1. **Login as Tester** (sarah@test.com)
   - Create a project
   - Add a bug assigned to john@test.com

2. **Logout and Login as Developer** (john@test.com)
   - You'll only see bugs assigned to john@test.com
   - Update status to "In Progress"
   - Add a comment

3. **Login as Admin** (admin@test.com)
   - You'll see ALL projects and bugs
   - Can manage everything

---

## Troubleshooting

**MongoDB won't connect?**
- Make sure `mongod` is running
- Or use MongoDB Atlas (cloud)

**Port 5000 in use?**
```bash
# Kill the process
# Windows:
netstat -ano | findstr :5000
taskkill /PID [PID] /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

**Frontend can't connect to backend?**
- Check backend is running (http://localhost:5000)
- Check `.env` files are created
- Verify CORS_ORIGIN matches frontend URL

---

## Next Steps

- Read [SETUP.md](./SETUP.md) for detailed documentation
- Check [backend/README_API.md](./backend/README_API.md) for API docs
- Explore the `brain/` folder for architecture details

**Happy bug tracking! 🐛**
