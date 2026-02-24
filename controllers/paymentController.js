const razorpay = require('../config/razorpay');
const crypto = require('crypto');

// @desc    Create Razorpay order
// @route   POST /api/payment/create-order
// @access  Private
const createOrder = async (req, res) => {
    try {
        const { amount } = req.body;

        // Validation
        if (!amount || amount <= 0) {
            return res.status(400).json({ 
                success: false, 
                error: 'Please provide a valid amount' 
            });
        }

        // Convert amount to paise (Razorpay uses paise)
        const amountInPaise = Math.round(amount * 100);

        // Create Razorpay order
        const options = {
            amount: amountInPaise,
            currency: 'INR',
            receipt: `receipt_${Date.now()}`,
            notes: {
                userId: req.session.userId
            }
        };

        const order = await razorpay.orders.create(options);

        res.json({
            success: true,
            orderId: order.id,
            amount: order.amount,
            currency: order.currency
        });
    } catch (error) {
        console.error('Create Order Error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to create order' 
        });
    }
};

// @desc    Verify Razorpay payment
// @route   POST /api/payment/verify
// @access  Private
const verifyPayment = async (req, res) => {
    try {
        const { razorpayPaymentId, razorpayOrderId, razorpaySignature } = req.body;

        // Validation
        if (!razorpayPaymentId || !razorpayOrderId || !razorpaySignature) {
            return res.status(400).json({ 
                success: false, 
                error: 'Please provide all payment details' 
            });
        }

        // Create signature verification
        const signatureData = razorpayOrderId + '|' + razorpayPaymentId;
        
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(signatureData)
            .digest('hex');

        // Verify signature
        if (expectedSignature === razorpaySignature) {
            // Payment verified successfully
            return res.json({
                success: true,
                message: 'Payment verified successfully'
            });
        } else {
            // Signature mismatch
            return res.status(400).json({
                success: false,
                error: 'Invalid signature'
            });
        }
    } catch (error) {
        console.error('Verify Payment Error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to verify payment' 
        });
    }
};

module.exports = {
    createOrder,
    verifyPayment
};
