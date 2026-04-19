# API Testing Guide & Examples

## Using cURL or Postman

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

**Expected Response:**
```json
{
  "status": "Server is running"
}
```

---

## Menu API Tests

### GET All Menu Items
```bash
curl http://localhost:5000/api/menu
```

**Expected Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Pasta",
    "price": 5.99,
    "category": "Lunch",
    "availability": true,
    "description": "Delicious Italian Pasta",
    "image": "",
    "createdAt": "2024-04-19T12:00:00Z"
  }
]
```

### GET Available Items Only
```bash
curl http://localhost:5000/api/menu/available
```

### GET Items by Category
```bash
curl http://localhost:5000/api/menu/category/Breakfast
```

Valid categories: `Breakfast`, `Lunch`, `Snacks`, `Beverages`, `Desserts`

### GET Single Item
```bash
curl http://localhost:5000/api/menu/507f1f77bcf86cd799439011
```

### POST - Add New Menu Item
```bash
curl -X POST http://localhost:5000/api/menu \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pizza",
    "price": 8.99,
    "category": "Lunch",
    "availability": true,
    "description": "Homemade Pizza",
    "image": "https://example.com/pizza.jpg"
  }'
```

### PUT - Update Menu Item
```bash
curl -X PUT http://localhost:5000/api/menu/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Pizza",
    "price": 9.99,
    "category": "Lunch",
    "availability": true
  }'
```

### DELETE Menu Item
```bash
curl -X DELETE http://localhost:5000/api/menu/507f1f77bcf86cd799439011
```

---

## Order API Tests

### POST - Create New Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "user": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890"
    },
    "items": [
      {
        "foodItemId": "507f1f77bcf86cd799439011",
        "quantity": 2,
        "price": 5.99
      }
    ],
    "total": 11.98,
    "specialInstructions": "No onions please"
  }'
```

**Expected Response:**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "user": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890"
  },
  "items": [
    {
      "foodItemId": "507f1f77bcf86cd799439011",
      "quantity": 2,
      "price": 5.99
    }
  ],
  "total": 11.98,
  "status": "Pending",
  "specialInstructions": "No onions please",
  "createdAt": "2024-04-19T12:30:00Z"
}
```

### GET All Orders
```bash
curl http://localhost:5000/api/orders
```

### GET Single Order
```bash
curl http://localhost:5000/api/orders/507f1f77bcf86cd799439012
```

### PUT - Update Order Status
```bash
curl -X PUT http://localhost:5000/api/orders/507f1f77bcf86cd799439012/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Confirmed"
  }'
```

Valid statuses: `Pending`, `Confirmed`, `Preparing`, `Ready`, `Completed`, `Cancelled`

### DELETE Order
```bash
curl -X DELETE http://localhost:5000/api/orders/507f1f77bcf86cd799439012
```

---

## Frontend Testing Scenarios

### Test Case 1: Load Menu
1. Open `http://localhost:8080`
2. **Expected:** Menu items appear within 2 seconds
3. **Verify:** Items show name, price, category buttons visible

### Test Case 2: Filter by Category
1. Click "Breakfast" button
2. **Expected:** Only breakfast items display
3. Click "All" button
4. **Expected:** All items display again

### Test Case 3: Add to Cart
1. Click "Add to Cart" on any item
2. **Expected:** Cart counter increases
3. Add same item again
4. **Expected:** Quantity increases, not duplicate item

### Test Case 4: View Cart
1. Click cart button
2. **Expected:** Shopping cart displays all items
3. Verify: Total price is correct (sum of all quantities × prices)

### Test Case 5: Update Quantity
1. In cart, click + button on an item
2. **Expected:** Quantity increases, total updates
3. Click - button
4. **Expected:** Quantity decreases
5. Click - until quantity = 0
6. **Expected:** Item removed from cart

### Test Case 6: Submit Order
1. Add items to cart
2. Click "Place Order"
3. Enter name: "Test User"
4. Enter email: "test@example.com"
5. Enter phone: "9876543210"
6. **Expected:** Success message with Order ID
7. **Verify:** Cart clears, switches back to menu

### Test Case 7: Invalid Email
1. Add item to cart
2. Click "Place Order"
3. Enter name: "Test User"
4. Enter email: "invalid-email" (no @)
5. **Expected:** Error message "Please enter a valid email address"

### Test Case 8: Unavailable Items
1. Check MongoDB, set availability to false
2. Refresh page
3. **Expected:** Item grayed out with "Out of Stock" button
4. Verify: Cannot add to cart

### Test Case 9: Error Handling
1. Stop backend server
2. Try to load menu
3. **Expected:** Error message "Failed to load menu. Please try again."
4. Verify: Retry button appears

---

## Browser Console Checks (F12 → Console)

Should see:
- ✅ No red error messages
- ✅ No CORS errors
- ✅ Network requests to `/api/menu` return 200

Should NOT see:
- ❌ "Failed to fetch"
- ❌ "CORS error"
- ❌ "Cannot GET /api"
- ❌ "Module not found"

---

## Network Tab Analysis (F12 → Network)

### When Loading Page:
1. `GET http://localhost:8080/` → 200 (OK)
2. `GET /api/menu` → 200 (OK), < 1s response time

### When Placing Order:
1. `POST /api/orders` → 201 (Created)
2. Response body contains Order ID

### Issues to Watch For:
- ❌ 5xx errors (backend issue)
- ❌ 4xx errors (request format issue)
- ❌ Slow responses (> 2s)
- ❌ Failed requests

---

## MongoDB Validation

Open MongoDB Compass or mongo shell:

```javascript
// Check database exists
show databases
// Should include: canteen-db

// Check collections
use canteen-db
show collections
// Should include: fooditems, orders

// Check items count
db.fooditems.countDocuments()
// Should return: > 0

// Check orders count
db.orders.countDocuments()
// Should return: number of orders placed

// View sample item
db.fooditems.findOne()
// Should show structure matching schema

// View sample order
db.orders.findOne()
// Should show structure matching schema
```

---

## Performance Testing

### Response Time Targets
- GET /api/menu: < 200ms
- POST /api/orders: < 300ms
- Category filter: < 100ms (client-side)

### Load Testing (Optional)
Using Apache Bench:
```bash
ab -n 100 -c 10 http://localhost:5000/api/menu
```

Expected: No errors, response time < 500ms

---

## Final Verification Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Menu items load (if database has data)
- [ ] Category filter works
- [ ] Add to cart works
- [ ] Cart displays correct total
- [ ] Order submission works
- [ ] Order ID returns in response
- [ ] No console errors
- [ ] No CORS errors
- [ ] MongoDB stores orders
- [ ] Email validation works
- [ ] Unavailable items show correctly
- [ ] Error handling displays messages

All tests passing? ✅ Ready for deployment!
