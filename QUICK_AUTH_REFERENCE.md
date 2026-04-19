# Quick Reference: Authentication Features

## Login Credentials Format

### Student Account
```
Email: student@example.com
Password: password123
Role: Student
```

### Manager Account
```
Email: manager@example.com
Password: password123
Role: Management
```

---

## Page URLs

| Page | URL | Access |
|------|-----|--------|
| Login | `/login` | Public |
| Signup | `/signup` | Public |
| Home (Orders) | `/` | Authenticated Users |
| Dashboard | `/dashboard` | Management Only |

---

## Available Actions by Role

### 👨‍🎓 STUDENT
| Action | Available |
|--------|-----------|
| Browse menu | ✅ |
| Filter items | ✅ |
| Add to cart | ✅ |
| Place order | ✅ |
| View own orders | ✅ |
| Add menu items | ❌ |
| Edit menu items | ❌ |
| View all orders | ❌ |
| Update order status | ❌ |

### 👨‍💼 MANAGEMENT
| Action | Available |
|--------|-----------|
| Browse menu | ✅ |
| Filter items | ✅ |
| Add to cart | ✅ |
| Place order | ✅ |
| View own orders | ✅ |
| Add menu items | ✅ |
| Edit menu items | ✅ |
| Delete menu items | ✅ |
| View all orders | ✅ |
| Update order status | ✅ |
| Delete orders | ✅ |

---

## Common Tasks

### How to Signup
1. Click "Sign up" link on login page
2. Enter name, email, password
3. Select role (Student or Management)
4. Confirm password matches
5. Click "Sign Up"
6. Auto-logged in, redirected to home

### How to Login
1. Go to `/login`
2. Enter email and password
3. Click "Login"
4. Redirected to home page

### How to Logout
1. Click "Logout" button in header
2. Redirected to login page
3. Token removed from storage

### How to Add Menu Item (Manager Only)
1. Click "📊 Dashboard" button
2. Click "+ Add Item"
3. Fill in name, price, category
4. Optional: Add description
5. Check "Available" if in stock
6. Click "Add Item"
7. Item appears in menu

### How to Edit Menu Item (Manager Only)
1. Go to Dashboard
2. Click "Edit" on item
3. Modify any field
4. Click "Update Item"
5. Changes visible immediately

### How to Delete Menu Item (Manager Only)
1. Go to Dashboard
2. Click "Delete" on item
3. Confirm deletion
4. Item removed

### How to Update Order Status (Manager Only)
1. Go to Dashboard → Orders
2. Find order in list
3. Click status dropdown
4. Select new status
5. Status updates in real-time

---

## Error Messages & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| "Email already registered" | Account exists | Use different email or login |
| "Invalid email or password" | Wrong credentials | Check email & password |
| "Password must be at least 6 characters" | Too short | Use 6+ character password |
| "Passwords do not match" | Confirm mismatch | Retype matching passwords |
| "Please fill in all fields" | Missing data | Complete all required fields |
| "Failed to load menu" | Backend down | Start backend server |
| "Invalid or expired token" | Token issue | Login again |
| "Only management can perform this action" | Access denied | Logout & login as manager |

---

## API Header Format

All authenticated API calls require:
```
Authorization: Bearer <JWT_TOKEN>
```

Example with curl:
```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..." \
     http://localhost:5000/api/orders
```

---

## Database User Schema

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, lowercase),
  password: String (hashed),
  role: "student" | "management",
  createdAt: Date
}
```

---

## JWT Token Info

- **Generated on:** Signup or Login
- **Expiration:** 7 days
- **Storage:** localStorage (key: 'token')
- **Sent with:** `Authorization: Bearer <token>`
- **Verified by:** `auth` middleware

---

## Fresh Signup Flow

```
User visits /signup
        ↓
Selects role & fills form
        ↓
Submit
        ↓
Password hashed (bcryptjs)
        ↓
User created in MongoDB
        ↓
JWT token generated
        ↓
Auto-login
        ↓
Redirect to /
        ↓
Home page with menu
```

---

## Order Placement Flow

```
Student on home page
        ↓
Adds items to cart
        ↓
Clicks "Place Order"
        ↓
Items sent to backend with userId
        ↓
Order created in MongoDB
        ↓
Associated with user
        ↓
Success message with Order ID
        ↓
Cart clears
```

---

## Manager Dashboard Workflow

```
Manager logs in
        ↓
Sees "Dashboard" button
        ↓
Clicks Dashboard
        ↓
Two tabs available:
    ├─ Menu Items
    │   ├─ Add Item form
    │   └─ Grid of all items
    │       ├─ Edit button
    │       └─ Delete button
    │
    └─ Orders
        ├─ Cards for each order
        └─ Status dropdown
            └─ Change status
```

---

## New API Endpoints Summary

### Auth Routes
```
POST   /api/auth/signup
POST   /api/auth/login
GET    /api/auth/me (protected)
POST   /api/auth/logout (protected)
```

### Menu Routes (Protected)
```
POST   /api/menu (management only)
PUT    /api/menu/:id (management only)
DELETE /api/menu/:id (management only)
```

### Order Routes (Protected)
```
POST   /api/orders (auto-associate with user)
GET    /api/orders (students see own, managers see all)
PUT    /api/orders/:id/status (management only)
DELETE /api/orders/:id (management or owner only)
```

---

## Installation Quick Ref

```bash
# Install backend deps
cd backend && npm install && cd ..

# Install frontend deps
cd frontend && npm install && cd ..

# Start backend
cd backend && npm run dev

# Start frontend (new terminal)
cd frontend && npm run dev

# Visit
http://localhost:8080
```

---

## Status Badge Colors

| Status | Badge Color | Meaning |
|--------|------------|---------|
| Pending | Yellow | Awaiting confirmation |
| Confirmed | Blue | Order confirmed |
| Preparing | Yellow | Being prepared |
| Ready | Cyan | Ready for pickup |
| Completed | Green | Order completed |
| Cancelled | Red | Order cancelled |

---

**All authentication features active and ready! 🔐✅**
