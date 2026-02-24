const User = require('../models/User');

// @desc    Register a new user
// @route   POST /register
// @access  Public
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validation
        if (!name || !email || !password) {
            return res.status(400).render('register', { 
                error: 'Please provide all fields',
                name,
                email 
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).render('register', { 
                error: 'User already exists with this email',
                name,
                email 
            });
        }

        // Create new user
        const user = await User.create({
            name,
            email,
            password
        });

        // Set session
        req.session.userId = user._id;
        req.session.userName = user.name;

        // Redirect to dashboard
        res.redirect('/dashboard');
    } catch (error) {
        console.error('Register Error:', error);
        res.status(500).render('register', { 
            error: 'Server error during registration',
            name: req.body.name,
            email: req.body.email
        });
    }
};

// @desc    Login user
// @route   POST /login
// @access  Public
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).render('login', { 
                error: 'Please provide email and password',
                email 
            });
        }

        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).render('login', { 
                error: 'Invalid credentials',
                email 
            });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).render('login', { 
                error: 'Invalid credentials',
                email 
            });
        }

        // Set session
        req.session.userId = user._id;
        req.session.userName = user.name;

        // Redirect to dashboard
        res.redirect('/dashboard');
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).render('login', { 
            error: 'Server error during login',
            email: req.body.email
        });
    }
};

// @desc    Logout user
// @route   POST /logout
// @access  Private
const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Logout Error:', err);
            return res.redirect('/dashboard');
        }
        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
};

// @desc    Show login form
// @route   GET /login
// @access  Public
const showLogin = (req, res) => {
    // If already logged in, redirect to dashboard
    if (req.session && req.session.userId) {
        return res.redirect('/dashboard');
    }
    res.render('login', { error: null, email: '' });
};

// @desc    Show register form
// @route   GET /register
// @access  Public
const showRegister = (req, res) => {
    // If already logged in, redirect to dashboard
    if (req.session && req.session.userId) {
        return res.redirect('/dashboard');
    }
    res.render('register', { error: null, name: '', email: '' });
};

module.exports = {
    register,
    login,
    logout,
    showLogin,
    showRegister
};
