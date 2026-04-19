# 🚀 QUICK START GUIDE

**Time to run: ~2 minutes**

## Step 1: Install Dependencies (1 minute)

```bash
# Terminal 1
cd backend
npm install

# Terminal 2  
cd frontend
npm install
```

## Step 2: Start MongoDB

Ensure MongoDB is running:
- **Local:** `mongod` command
- **Cloud:** Use MongoDB Atlas (update .env)

## Step 3: Start Backend (Terminal 1)

```bash
cd backend
npm run dev
```

✅ Expected output: `Server running on http://localhost:5000`

## Step 4: Start Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

✅ Expected output: `Local: http://localhost:8080/`

## Step 5: Open Browser

Visit: **http://localhost:8080**

---

## ✅ Verification

- [ ] Page loads
- [ ] No console errors (F12)
- [ ] Menu shows (if DB has data)
- [ ] Can add items to cart
- [ ] Can submit order
- [ ] No red errors

---

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| "Cannot GET /api/menu" | Check backend running on port 5000 |
| Port already in use | Change port in .env or vite.config.js |
| MongoDB error | Start MongoDB or check .env connection |
| Empty menu | Add sample data to fooditems collection |

**Full troubleshooting:** See [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

---

## 📖 Documentation

- **[README.md](README.md)** - Full project info
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup
- **[API_TESTING_GUIDE.md](API_TESTING_GUIDE.md)** - API examples
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Issue solutions
- **[PROJECT_STATUS.md](PROJECT_STATUS.md)** - Quality report

---

**You're ready to go! 🎉**
