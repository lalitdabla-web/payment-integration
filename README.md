# Node.js Express MVC Project with Authentication and Razorpay

A complete Node.js Express application with MVC architecture, user authentication, and Razorpay payment integration.

## Features

- **MVC Architecture**: Proper separation of concerns with controllers, models, routes, and views
- **User Authentication**: Register, Login, Logout with bcrypt password hashing
- **Session Management**: Express-session for authentication state
- **Razorpay Integration**: Complete payment flow with order creation and verification
- **MongoDB Database**: Mongoose ODM for data modeling

## Project Structure

```
project-root/
├── config/
│   ├── database.js      # MongoDB connection
│   └── razorpay.js      # Razorpay instance
├── controllers/
│   ├── authController.js     # Authentication logic
│   └── paymentController.js   # Payment logic
├── models/
│   └── User.js         # User schema
├── routes/
│   ├── authRoutes.js      # Auth routes
│   ├── paymentRoutes.js   # API routes
│   └── indexRoutes.js     # Main routes
├── middleware/
│   └── authMiddleware.js  # Auth protection
├── views/
│   ├── login.ejs       # Login page
│   ├── register.ejs   # Register page
│   └── dashboard.ejs   # Dashboard page
├── public/
│   ├── css/
│   │   └── style.css   # Styles
│   └── js/
│       └── payment.js # Frontend payment logic
├── .env                # Environment variables
├── app.js              # Main application file
└── package.json        # Dependencies
```

## Prerequisites

1. Node.js (v14 or higher)
2. MongoDB (local or Atlas)
3. Razorpay Account

## Installation

1. **Install Dependencies**
   
```
bash
   npm install
   
```

2. **Configure Environment Variables**
   
   Edit the `.env` file with your credentials:
   
```
env
   # Server Configuration
   PORT=3000

   # MongoDB Connection
   MONGODB_URI=mongodb://localhost:27017/razorpay_mvc

   # Razorpay Configuration (get from your Razorpay dashboard)
   RAZORPAY_KEY_ID=your_razorpay_key_id_here
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret_here

   # Session Configuration
   SESSION_SECRET=your_super_secret_session_key_here
   
```

3. **Start MongoDB**
   
```
bash
   # Local MongoDB
   mongod
   
```

4. **Run the Application**
   
```
bash
   npm start
   
```

5. **Access the Application**
   Open browser: `http://localhost:3000`

## API Endpoints

### Authentication Routes
- `GET /register` - Show registration form
- `POST /register` - Register new user
- `GET /login` - Show login form
- `POST /login` - Login user
- `POST /logout` - Logout user

### Payment Routes (Protected)
- `POST /api/payment/create-order` - Create Razorpay order
- `POST /api/payment/verify` - Verify payment signature

### Main Routes
- `GET /` - Redirect to login
- `GET /dashboard` - User dashboard (protected)

## Usage Flow

1. **Register**: Visit `/register` to create an account
2. **Login**: Visit `/login` to authenticate
3. **Dashboard**: After login, redirect to `/dashboard`
4. **Add Money**: Enter amount and click "Add Money" button
5. **Payment**: Complete payment via Razorpay checkout
6. **Verify**: Payment is automatically verified
7. **Logout**: Click "Logout" to end session

## Security Features

- Passwords hashed with bcrypt (salt rounds: 10)
- Session-based authentication
- Protected routes via middleware
- Signature verification for Razorpay payments
- Environment variables for sensitive data

## Razorpay Testing

Use Razorpay's test credentials:
1. Generate test API keys from Razorpay Dashboard
2. Use test card: 4111 1111 1111 1111
3. Any future expiry and CVV

## License

ISC
