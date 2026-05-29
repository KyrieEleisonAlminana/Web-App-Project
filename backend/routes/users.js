const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, restrictTo } = require('../middleware/auth');

router.get('/', protect, restrictTo('admin'), async (req, res) => {
  const users = await User.find().select('-googleId');
  res.json(users);
});

router.patch('/:id/role', protect, restrictTo('admin'), async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true });
  res.json(user);
});

router.patch('/profile', protect, async (req, res) => {
  const { bio, department } = req.body;
  const user = await User.findByIdAndUpdate(req.user._id, { bio, department }, { new: true });
  res.json(user);
});

module.exports = router;