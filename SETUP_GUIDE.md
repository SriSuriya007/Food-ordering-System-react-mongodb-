# Setup and Deployment Guide

## Pre-Requisites
- Node.js v14+ installed
- MongoDB running locally or MongoDB Atlas account
- npm or yarn package manager

## Project Structure Verification

```
project/
├── backend/
│   ├── models/
│   │   ├── FoodItem.js ✓
│   │   └── Order.js ✓
│   ├── routes/
│   │   ├── menu.js ✓
│   │   └── order.js ✓
│   ├── package.json ✓
│   ├── server.js ✓
│   ├── .env ✓
│   └── .gitignore ✓
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Menu.jsx ✓
│   │   ├── styles/
│   │   │   └── Menu.css ✓
│   │   ├── App.jsx ✓
│   │   ├── App.css ✓
│   │   └── main.jsx ✓
│   ├── package.json ✓
│   ├── vite.config.js ✓
│   ├── index.html ✓
│   └── .gitignore ✓
├── README.md ✓
└── SETUP_GUIDE.md ✓
```

All files are ✓ verified and ready!

## Backend Setup (Port 5000)

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

Expected dependencies:
- express: ^4.18.2
- mongoose: ^7.0.0
- cors: ^2.8.5
- dotenv: ^16.0.3
- nodemon: ^2.0.20 (dev)

### Step 2: Configure Environment
The `.env` file is pre-configured with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/canteen-db
NODE_ENV=development
```

**For MongoDB Atlas:**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/canteen-db?retryWrites=true&w=majority
```

### Step 3: Start MongoDB
**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas** (update .env with connection string)

### Step 4: Start Backend Server
```bash
npm run dev
```

Expected output:
```
Server running on http://localhost:5000
Connected to MongoDB
```

### Verify Backend
```bash
curl http://localhost:5000/api/health
```

Response: `{"status":"Server is running"}`

## Frontend Setup (Port 8080)

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

Expected dependencies:
- react: ^18.2.0
- react-dom: ^18.2.0
- axios: ^1.3.0
- vite: ^4.1.0
- @vitejs/plugin-react: ^3.1.0

### Step 2: Start Frontend Server
```bash
npm run dev
```

Expected output:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:8080/
  ➜  press h to show help
```

### Step 3: Open Application
Navigate to: `http://localhost:8080`

## Simultaneous Startup (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 3 (Optional) - Monitor:**
```bash
cd backend
npm install -g mongodb-compass  # Optional: GUI for MongoDB
```

## API Endpoints Summary

### Health Check
- `GET http://localhost:5000/api/health`

### Menu Routes
- `GET /api/menu` - Get all items
- `GET /api/menu/available` - Get available items
- `GET /api/menu/category/:category` - Filter by category
- `GET /api/menu/:id` - Get single item
- `POST /api/menu` - Add item (admin)
- `PUT /api/menu/:id` - Update item (admin)
- `DELETE /api/menu/:id` - Delete item (admin)

### Order Routes
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update status (admin)
- `DELETE /api/orders/:id` - Delete order

## Testing Workflow

### 1. Test Menu Loading
1. Open `http://localhost:8080`
2. Verify menu appears
3. Check browser console (F12) for errors

### 2. Test Category Filter
1. Click category buttons
2. Verify items filter correctly

### 3. Test Adding to Cart
1. Click "Add to Cart" on any item
2. Check cart counter updates
3. Click cart button to view

### 4. Test Order Submission
1. Add items to cart
2. Click "Place Order"
3. Fill in: Name, Email (must contain @), Phone
4. Verify success message with Order ID

### 5. Verify Backend Data
Use MongoDB Compass or mongo shell:
```bash
use canteen-db
db.fooditems.find()
db.orders.find()
```

## Common Issues & Solutions

### Issue: "Cannot GET /api/menu"
**Solution:** 
- Check backend is running on port 5000
- Verify MongoDB connection
- Check console logs

### Issue: "Failed to load menu"
**Solution:**
- Clear browser cache (Ctrl+Shift+Delete)
- Check network tab (F12 → Network)
- Verify CORS settings in server.js
- Check backend error logs

### Issue: "Port 8080 already in use"
**Solution:**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :8080
kill -9 <PID>
```

### Issue: "Cannot find module 'express'"
**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Issue: MongoDB Connection Error
**Solution:**
1. Verify MongoDB is running
2. Check connection string in .env
3. For Atlas: Whitelist your IP
4. Check username/password

## Build for Production

### Frontend Build
```bash
cd frontend
npm run build
```

Output: `frontend/dist/` folder

### Deploy to Server
1. Copy `dist/` contents to web server
2. Configure server to proxy `/api` to backend
3. Update API endpoints if backend is on different domain

### Backend Deployment
1. Install Node.js on server
2. Copy `backend/` folder
3. Install dependencies: `npm install --production`
4. Set environment variables on server
5. Use process manager (PM2):
```bash
npm install -g pm2
pm2 start server.js --name canteen
pm2 save
pm2 startup
```

## Database Seeding (Optional)

Create sample data in MongoDB:
```javascript
db.fooditems.insertMany([
  { name: "Pasta", price: 5.99, category: "Lunch", availability: true },
  { name: "Coffee", price: 2.50, category: "Beverages", availability: true },
  { name: "Burger", price: 7.99, category: "Lunch", availability: true }
])
```

## Code Quality Checklist

✅ All imports/exports verified
✅ All async/await properly handled
✅ Error handling implemented
✅ CORS configured correctly
✅ Input validation added
✅ Email validation with @ check
✅ CSS syntax verified
✅ Responsive design implemented
✅ React hooks dependencies correct
✅ No console errors (verify in F12)
✅ Database schema matches API
✅ Package versions compatible

## Performance Tips

1. **Frontend:**
   - Enable production build: `npm run build`
   - Use browser DevTools (F12) for performance analysis
   - Check Network tab for slow API calls

2. **Backend:**
   - Add database indexes for frequently queried fields
   - Implement pagination for menu items
   - Add request logging middleware

3. **Database:**
   - Ensure MongoDB indexes exist
   - Regular backup of data
   - Monitor connection pool

## Next Steps

1. ✅ Verify both servers running
2. ✅ Test full user workflow
3. ✅ Review browser console for errors
4. ✅ Check MongoDB for saved data
5. ✅ Run production build when ready
6. ✅ Deploy to production server

## Support

For issues:
1. Check browser console (F12)
2. Check terminal logs
3. Verify .env configuration
4. Check MongoDB connection
5. Review API response in Network tab

All systems ready for deployment! 🚀
