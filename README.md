# College Canteen Food Ordering System

A full-stack web application for managing food orders in a college canteen.

## Project Structure

```
project/
├── backend/
│   ├── models/
│   │   ├── FoodItem.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── menu.js
│   │   └── order.js
│   ├── package.json
│   ├── server.js
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Menu.jsx
    │   ├── styles/
    │   │   └── Menu.css
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── package.json
    ├── vite.config.js
    └── index.html
```

## Technical Specifications

- **Frontend:** React (Vite) running on port 8080
- **Backend:** Express.js API running on port 5000
- **Database:** MongoDB via Mongoose

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure the `.env` file with your MongoDB connection string:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/canteen-db
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm start
   ```
   Or for development with hot reload:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:8080`

## Features

### Frontend
- Browse food items by category
- Add items to cart
- View and modify cart items
- Place orders with user details
- Responsive design

### Backend
- RESTful API endpoints
- MongoDB integration with Mongoose
- CORS enabled for frontend communication
- Error handling middleware
- Data validation

## API Endpoints

### Menu Routes (`/api/menu`)
- `GET /api/menu` - Get all menu items
- `GET /api/menu/category/:category` - Get items by category
- `GET /api/menu/available` - Get available items only
- `GET /api/menu/:id` - Get single menu item
- `POST /api/menu` - Create new menu item (admin)
- `PUT /api/menu/:id` - Update menu item (admin)
- `DELETE /api/menu/:id` - Delete menu item (admin)

### Order Routes (`/api/orders`)
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Update order status (admin)
- `DELETE /api/orders/:id` - Delete order

## Data Models

### FoodItem
```javascript
{
  name: String,
  price: Number,
  category: String (Breakfast, Lunch, Snacks, Beverages, Desserts),
  availability: Boolean,
  description: String,
  image: String,
  createdAt: Date
}
```

### Order
```javascript
{
  user: {
    name: String,
    email: String,
    phone: String
  },
  items: [{
    foodItemId: ObjectId,
    quantity: Number,
    price: Number
  }],
  total: Number,
  status: String (Pending, Confirmed, Preparing, Ready, Completed, Cancelled),
  specialInstructions: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Running Both Servers

Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:8080`

## Build for Production

### Frontend
```bash
cd frontend
npm run build
```

The production-ready files will be in the `dist` folder.

## Notes

- The Vite configuration automatically proxies `/api` requests to the backend
- CORS is enabled to allow requests from the frontend
- MongoDB must be running before starting the backend server
- For MongoDB Atlas, update the `.env` file with your connection string

## License

ISC

## Author

College Canteen Project
