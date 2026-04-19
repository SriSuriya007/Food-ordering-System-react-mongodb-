# MongoDB Setup Guide

## ⚠️ Current Status
The backend servers are running successfully, but MongoDB connection is **not configured**. You need to set up a MongoDB database to fully test the authentication and ordering system.

## Option 1: MongoDB Atlas (Cloud - Recommended for Quick Start) ⭐

### Step-by-Step Setup

1. **Create Free Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Click "Try Free"
   - Sign up with email or Google

2. **Create Cluster**
   - After login, click "Create" → select "Cluster"
   - Choose **Free tier** (0.5GB storage)
   - Select AWS provider and closest region to you
   - Click "Create Cluster" (wait 1-3 minutes)

3. **Create Database User**
   - Go to "Database Access" tab
   - Click "Add New Database User"
   - Username: `canteen_user`
   - Password: Create a strong password (save it!)
   - Click "Add User"

4. **Allow Network Access**
   - Go to "Network Access" tab
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere"
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Databases" tab
   - Click "Connect" button
   - Select "Drivers"
   - Copy the connection string (shows MongoDB 6.0+)
   - It will look like:
   ```
   mongodb+srv://canteen_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

6. **Update Backend .env**
   - Open: `backend/.env`
   - Replace the `MONGODB_URI` line with your connection string
   - Change `YOUR_PASSWORD` to your actual password
   - Add `/canteen-db` before the `?` to specify database:
   ```
   MONGODB_URI=mongodb+srv://canteen_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/canteen-db?retryWrites=true&w=majority
   ```

7. **Restart Backend Server**
   - Press `Ctrl+C` in the backend terminal to stop the server
   - Run: `npm run dev`
   - Should see: "Connected to MongoDB" ✅

---

## Option 2: Local MongoDB Installation

### Windows Installation

1. **Download MongoDB Community Edition**
   - Go to https://www.mongodb.com/try/download/community
   - Select Windows
   - Click "Download"

2. **Run Installer**
   - Execute the downloaded `.msi` file
   - Choose "Complete" installation
   - Install MongoDB Compass (GUI tool) - recommended

3. **Start MongoDB Service**
   ```powershell
   # MongoDB should auto-start, or manually start with:
   mongod
   ```

4. **Update .env** (no changes needed if using default)
   ```
   MONGODB_URI=mongodb://localhost:27017/canteen-db
   ```

5. **Restart Backend Server**
   - Press `Ctrl+C` in backend terminal
   - Run: `npm run dev`
   - Should see: "Connected to MongoDB" ✅

---

## Option 3: Docker (Advanced)

If you have Docker installed:

```powershell
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Then restart the backend server.

---

## Testing the Connection

Once MongoDB is configured and backend reconnects:

### Test Signup
```powershell
$body = @{"name"="Test Student";"email"="student@test.com";"password"="password123";"role"="student"} | ConvertTo-Json
Invoke-WebRequest -Uri "http://localhost:5000/api/auth/signup" -Method Post -ContentType "application/json" -Body $body
```

### Expected Response
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "name": "Test Student",
    "email": "student@test.com",
    "role": "student"
  }
}
```

---

## Troubleshooting

### "MongoDB connection error: connect ECONNREFUSED"
- MongoDB is not running
- Make sure you started the MongoDB service or connected to Atlas
- Check your `MONGODB_URI` in `.env`

### "operation timed out after 10000ms"
- MongoDB server is unreachable
- Check your network connection
- If using Atlas, verify IP whitelist allows your connection

### Cannot find MongoDB locally
- Use MongoDB Atlas instead (Option 1) - no local installation needed
- Or install MongoDB Community Edition from https://www.mongodb.com

---

## Quick Commands Reference

### Restart Backend After Config Changes
```powershell
cd backend
npm run dev
```

### Test API Endpoints
```powershell
# Signup
$body = @{"name"="John";"email"="john@test.com";"password"="pass123";"role"="student"} | ConvertTo-Json
Invoke-WebRequest -Uri "http://localhost:5000/api/auth/signup" -Method Post -ContentType "application/json" -Body $body

# Login
$body = @{"email"="john@test.com";"password"="pass123"} | ConvertTo-Json
Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" -Method Post -ContentType "application/json" -Body $body
```

---

## Status Checklist

- [ ] Servers Running
  - [ ] Backend: http://localhost:5000 ✅
  - [ ] Frontend: http://localhost:8080 ✅
- [ ] Database Configured
  - [ ] MongoDB Atlas OR Local MongoDB set up
  - [ ] Connection string in `.env`
  - [ ] Backend shows "Connected to MongoDB" on startup
- [ ] Authentication Tested
  - [ ] Signup endpoint working
  - [ ] Login endpoint working
  - [ ] Tokens generated correctly
- [ ] Frontend Tested
  - [ ] Signup page loads
  - [ ] Can create new account
  - [ ] Can login with created account
  - [ ] Redirected to home page after login

---

## Next Steps

1. **Choose MongoDB setup** (Atlas recommended - fastest)
2. **Update `.env` with connection string**
3. **Restart backend server**
4. **Test authentication in browser**: http://localhost:8080
5. **Enjoy your app!** 🎉
