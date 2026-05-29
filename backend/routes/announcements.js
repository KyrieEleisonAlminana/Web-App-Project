const express = require('express');
const router = express.Router();
const Announcement = require('../models/Announcement');
const { protect, restrictTo } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  const { department } = req.query;
  const filter = department ? { department } : {};
  const announcements = await Announcement.find(filter).populate('postedBy', 'name avatar').sort('-createdAt');
  res.json(announcements);
});

router.post('/', protect, restrictTo('admin', 'teacher'), async (req, res) => {
  const announcement = await Announcement.create({ ...req.body, postedBy: req.user._id });
  res.status(201).json(announcement);
});

router.patch('/:id', protect, restrictTo('admin'), async (req, res) => {
  const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('postedBy', 'name avatar');
  res.json(announcement);
});

router.delete('/:id', protect, restrictTo('admin'), async (req, res) => {
  await Announcement.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;