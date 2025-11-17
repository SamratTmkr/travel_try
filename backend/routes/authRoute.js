const express = require('express');
const router = express.Router();
const { 
  register, 
  login, 
  logout, 
  getMe,
  verifyEmail,
  resendVerificationCode
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Test route
router.get('/test', (req, res) => {
  res.json({ message: 'Auth routes are working!' });
});

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/verify-email', verifyEmail);
router.post('/resend-verification', resendVerificationCode);

// Add refresh token endpoint
router.get('/refresh-token', (req, res) => {
  // This is a placeholder - implement refresh token logic in your auth controller
  res.status(200).json({ message: 'Refresh token endpoint' });
});

// Protected routes
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);

// 404 handler for /api/auth/*
router.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl
  });
});

// Error handling middleware
router.use((err, req, res, next) => {
  console.error('Auth route error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

module.exports = router;
