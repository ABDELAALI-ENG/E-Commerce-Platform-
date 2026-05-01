# E-Commerce Platform

A full-stack e-commerce solution with real-time inventory management, secure payment processing, and an intuitive admin dashboard.

## Tech Stack

- **Frontend**: React 18, Vite, Zustand (state management), React Router
- **Backend**: Node.js, Express, MongoDB, Socket.IO
- **Payment**: Stripe
- **Authentication**: JWT (JSON Web Tokens)

## Features

✅ User authentication (register/login)  
✅ Product browsing with search and filtering  
✅ Shopping cart management  
✅ Secure checkout with Stripe payment integration  
✅ Real-time inventory management  
✅ Order tracking  
✅ Admin dashboard with analytics  
✅ Responsive design  

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Stripe account for payment processing

## Installation & Setup

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Edit .env and add your configuration:
# - MONGODB_URI: Your MongoDB connection string
# - JWT_SECRET: A secure random string
# - STRIPE_SECRET_KEY: Your Stripe secret key
# - CLIENT_URL: http://localhost:5173
```

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Edit .env and add your Stripe publishable key
```

### 3. Start MongoDB

Make sure MongoDB is running on your local machine or update the `MONGODB_URI` in the backend `.env` file to use MongoDB Atlas.

### 4. Run the Application

**Start Backend:**
```bash
cd backend
npm run dev
```
The backend will run on `http://localhost:5000`

**Start Frontend:**
```bash
cd frontend
npm run dev
```
The frontend will run on `http://localhost:5173`

## Default Admin Account

You need to create an admin account manually in MongoDB:

1. Register a new user through the app
2. In MongoDB, find the user document and change the `role` field from `"customer"` to `"admin"`

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)

### Products
- `GET /api/products` - Get all products (with pagination, search, filter)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)
- `GET /api/products/categories` - Get all categories
- `PATCH /api/products/:id/stock` - Update stock (admin only)

### Orders
- `POST /api/orders/payment-intent` - Create payment intent
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status (admin only)

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/:id` - Delete user

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
STRIPE_SECRET_KEY=your_stripe_secret_key_here
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
```

## Project Structure

```
ecommerce-platform/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   └── adminRoutes.js
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── ProductDetail.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Checkout.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Profile.jsx
    │   │   ├── MyOrders.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── store/
    │   │   ├── authStore.js
    │   │   └── cartStore.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    └── package.json
```

## Key Features Explained

### Real-time Inventory Management
- Socket.IO integration for real-time stock updates
- Automatic stock deduction on purchase
- Low stock alerts in admin dashboard

### Secure Payment Processing
- Stripe integration for secure payments
- Payment intents API for modern checkout flow
- Automatic order creation after successful payment

### Admin Dashboard
- Sales analytics and statistics
- Order management
- Product inventory tracking
- User management

### Shopping Cart
- Persistent cart state using Zustand
- Add/remove items
- Update quantities
- Real-time price calculations

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running locally or check your MongoDB Atlas connection string

**Stripe Payment Issues:**
- Verify you're using test keys during development
- Check that the publishable key is in frontend .env and secret key is in backend .env

**CORS Errors:**
- Make sure CLIENT_URL in backend .env matches your frontend URL

## License

MIT License

## Support

For issues or questions, please open an issue on GitHub.
