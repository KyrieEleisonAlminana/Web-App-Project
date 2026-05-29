const express = require('express');
const router = express.Router();
const LostFound = require('../models/LostFound');
const { protect, restrictTo } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  const items = await LostFound.find().populate('postedBy', 'name avatar').sort('-date');
  res.json(items);
});

router.post('/', protect, async (req, res) => {
  const item = await LostFound.create({ ...req.body, postedBy: req.user._id });
  res.status(201).json(item);
});

router.patch('/:id/status', protect, async (req, res) => {
  const item = await LostFound.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(item);
});

router.patch('/:id', protect, async (req, res) => {
  const item = await LostFound.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('postedBy', 'name avatar');
  res.json(item);
});

router.delete('/:id', protect, restrictTo('admin'), async (req, res) => {
  await LostFound.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;