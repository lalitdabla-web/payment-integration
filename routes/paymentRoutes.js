const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { requireAuth } = require('../middleware/authMiddleware');

// @desc    Create Razorpay order
// @route   POST /api/payment/create-order
router.post('/create-order', requireAuth, paymentController.createOrder);

// @desc    Verify Razorpay payment
// @route   POST /api/payment/verify
router.post('/verify', requireAuth, paymentController.verifyPayment);

module.exports = router;
