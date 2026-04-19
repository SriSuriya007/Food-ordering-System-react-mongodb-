# MongoDB Atlas Configuration - Final Step

Your MongoDB Atlas connection is almost ready! 

## ✅ What's Been Done:
- Updated `backend/.env` with your MongoDB Atlas cluster credentials
- Username: `srisuryas24aid_db_user`
- Cluster: `cluster0.09umirg.mongodb.net`
- Database: `canteen-db`

## ⚠️ What You Need to Do:

Open `backend/.env` and replace `<db_password>` with your actual MongoDB Atlas password:

**Current (incomplete):**
```
MONGODB_URI=mongodb+srv://srisuryas24aid_db_user:<db_password>@cluster0.09umirg.mongodb.net/canteen-db?retryWrites=true&w=majority
```

**Should be (with your password):**
```
MONGODB_URI=mongodb+srv://srisuryas24aid_db_user:YOUR_ACTUAL_PASSWORD@cluster0.09umirg.mongodb.net/canteen-db?retryWrites=true&w=majority
```

## How to Find Your Password:

If you forgot your password:
1. Go to https://www.mongodb.com/cloud/atlas
2. Login to your account
3. Go to **Database Access** tab
4. Find user `srisuryas24aid_db_user`
5. Click **Edit** → **Password** → **Copy and paste new password**

Or if you have it saved, just paste it where it says `<db_password>`

## After Updating:

1. Save the `.env` file
2. Restart the backend server:
   ```powershell
   cd backend
   npm run dev
   ```
3. You should see: `✅ Connected to MongoDB`

## Quick Start Again:

```powershell
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend (in new terminal)
cd frontend
npm run dev

# Open browser to: http://localhost:8080
```

Done! Your app will now use persistent MongoDB Atlas instead of in-memory storage.
