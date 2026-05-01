# Quick Start Guide

## Getting Started in 5 Minutes

### Step 1: Setup Environment Files

**Backend:**
```bash
cd backend
copy .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
CLIENT_URL=http://localhost:5173
```

**Frontend:**
```bash
cd frontend
copy .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

> **Note**: Get your Stripe keys from https://dashboard.stripe.com/test/apikeys

### Step 2: Start MongoDB

Make sure MongoDB is running on your system:
- **Windows**: Start MongoDB service or run `mongod`
- **Mac**: `brew services start mongodb-community`
- **Linux**: `sudo systemctl start mongod`

Or use MongoDB Atlas (cloud) and update the `MONGODB_URI` accordingly.

### Step 3: Seed Database with Sample Data

```bash
cd backend
npm run seed
```

This creates:
- ✅ Admin account: `admin@shophub.com` / `admin123`
- ✅ Customer account: `john@example.com` / `customer123`
- ✅ 8 sample products

### Step 4: Start Backend Server

```bash
cd backend
npm run dev
```

You should see:
```
MongoDB Connected: localhost
Server running on port 5000
```

### Step 5: Start Frontend Application

Open a new terminal:
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.x.x ready in xxx ms
➜  Local:   http://localhost:5173/
```

### Step 6: Access the Application

Open your browser and navigate to: **http://localhost:5173**

## Test the Application

### As a Customer:
1. Login with: `john@example.com` / `customer123`
2. Browse products on the home page
3. Click on a product to view details
4. Add items to cart
5. Proceed to checkout
6. Fill in shipping information
7. Use Stripe test card: `4242 4242 4242 4242`
   - Expiry: Any future date
   - CVC: Any 3 digits
   - ZIP: Any 5 digits
8. Complete purchase
9. View order in "My Orders"

### As an Admin:
1. Login with: `admin@shophub.com` / `admin123`
2. Click "Admin" in the navigation
3. View dashboard statistics
4. Check orders tab
5. Review product inventory
6. Monitor low stock items

## Troubleshooting

**Issue**: MongoDB connection error
```
Solution: Ensure MongoDB is running or check MONGODB_URI in .env
```

**Issue**: CORS errors
```
Solution: Verify CLIENT_URL in backend/.env matches frontend URL
```

**Issue**: Stripe payment fails
```
Solution: 
- Use test keys (pk_test_... and sk_test_...)
- Use test card number: 4242 4242 4242 4242
- Check that both .env files have correct Stripe keys
```

**Issue**: Port already in use
```
Solution: Change PORT in backend/.env or stop other processes using port 5000/5173
```

## Next Steps

- Customize product images by updating the `images` array in products
- Add more products through the admin interface
- Configure real Stripe keys for production
- Set up email notifications
- Add product reviews and ratings
- Implement wishlist functionality

## Support

For issues or questions, refer to the main README.md file.
