const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// @desc    Show register form
// @route   GET /register
router.get('/register', authController.showRegister);

// @desc    Register a new user
// @route   POST /register
router.post('/register', authController.register);

// @desc    Show login form
// @route   GET /login
router.get('/login', authController.showLogin);

// @desc    Login user
// @route   POST /login
router.post('/login', authController.login);

// @desc    Logout user
// @route   POST /logout
router.post('/logout', authController.logout);

module.exports = router;
