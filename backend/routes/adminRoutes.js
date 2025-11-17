const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const {
  getUsers,
  updateUserRole,
} = require('../controllers/adminUserController');

// Admin routes - protected and admin only
router.route('/users')
  .get(protect, admin, getUsers);

router.route('/users/:userId/role')
  .put(protect, admin, updateUserRole);

module.exports = router;
