# Node.js Express MVC Project with Authentication and Razorpay

## Project Overview
- Build a complete Node.js (Express) project with MVC architecture
- Include authentication system (Register, Login, Logout)
- Integrate Razorpay payment gateway
- Use MongoDB with Mongoose for database

## Architecture Structure
```
project-root/
├── config/
│   ├── database.js
│   └── razorpay.js
├── controllers/
│   ├── authController.js
│   └── paymentController.js
├── models/
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   ├── paymentRoutes.js
│   └── indexRoutes.js
├── middleware/
│   └── authMiddleware.js
├── views/
│   ├── login.ejs
│   ├── register.ejs
│   └── dashboard.ejs
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── payment.js
├── .env
├── app.js
└── package.json
```

## Task List

### Step 1: Initialize Project
- [x] Create package.json with dependencies
- [x] Install dependencies (express, mongoose, bcrypt, express-session, ejs, razorpay, crypto, dotenv)

### Step 2: Configuration Files
- [x] Create config/database.js - MongoDB connection
- [x] Create config/razorpay.js - Razorpay instance
- [x] Create .env file with environment variables

### Step 3: Database Model
- [x] Create models/User.js - User schema with name, email, password

### Step 4: Middleware
- [x] Create middleware/authMiddleware.js - Protect dashboard routes

### Step 5: Controllers
- [x] Create controllers/authController.js - Register, Login, Logout logic
- [x] Create controllers/paymentController.js - Create order, Verify payment

### Step 6: Routes
- [x] Create routes/authRoutes.js - /register, /login, /logout
- [x] Create routes/paymentRoutes.js - /api/payment/create-order, /api/payment/verify
- [x] Create routes/indexRoutes.js - /, /dashboard

### Step 7: Views (Frontend)
- [x] Create views/register.ejs - Registration form
- [x] Create views/login.ejs - Login form
- [x] Create views/dashboard.ejs - User dashboard with amount input

### Step 8: Public Assets
- [x] Create public/css/style.css - Minimal styling
- [x] Create public/js/payment.js - Razorpay checkout integration

### Step 9: Main App File
- [x] Create app.js - Express app setup with all configurations

## Dependencies
- express
- mongoose
- bcrypt
- express-session
- ejs
- razorpay
- dotenv

## Environment Variables
- PORT
- MONGODB_URI
- RAZORPAY_KEY_ID
- RAZORPAY_KEY_SECRET
- SESSION_SECRET
