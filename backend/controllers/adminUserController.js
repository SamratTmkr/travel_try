const User = require('../models/userModel');
const asyncHandler = require('express-async-handler');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || '';
  const sortBy = req.query.sortBy || 'createdAt';
  const sortOrder = req.query.sortOrder || 'desc';

  const sortOptions = {};
  sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

  const query = {};
  
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const total = await User.countDocuments(query);
  const pages = Math.ceil(total / limit);
  const skip = (page - 1) * limit;

  const users = await User.find(query)
    .select('-password')
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);

  res.json({
    users,
    total,
    pages,
    page,
    limit,
  });
});

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  const userId = req.params.id;

  // Check if the role is valid (0 for user, 1 for admin)
  if (role !== 0 && role !== 1) {
    res.status(400);
    throw new Error('Invalid role. Role must be 0 (user) or 1 (admin)');
  }

  // Don't allow modifying the role of the current user
  if (userId === req.user.id) {
    res.status(400);
    throw new Error('Cannot modify your own role');
  }

  const user = await User.findById(userId);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.role = role;
  const updatedUser = await user.save();

  // Remove password from the response
  const { password, ...userData } = updatedUser._doc;

  res.json({
    message: 'User role updated successfully',
    user: userData,
  });
});

module.exports = {
  getUsers,
  updateUserRole,
};
