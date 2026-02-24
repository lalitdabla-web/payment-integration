// Middleware to protect routes - only allow authenticated users
const requireAuth = (req, res, next) => {
    // Check if user is logged in (session exists)
    if (req.session && req.session.userId) {
        return next();
    }
    // Redirect to login if not authenticated
    res.redirect('/login');
};

module.exports = { requireAuth };
