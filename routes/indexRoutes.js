const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/authMiddleware');

// @desc    Show home page
// @route   GET /
router.get('/', (req, res) => {
    // If already logged in, redirect to dashboard
    if (req.session && req.session.userId) {
        return res.redirect('/dashboard');
    }
    res.redirect('/login');
});

// @desc    Show dashboard
// @route   GET /dashboard
router.get('/dashboard', requireAuth, (req, res) => {
    res.render('dashboard', { 
        userName: req.session.userName,
        razorpayKeyId: process.env.RAZORPAY_KEY_ID
    });
});

module.exports = router;
