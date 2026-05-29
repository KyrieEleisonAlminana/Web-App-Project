const express = require('express');
const router = express.Router();
const ServiceRequest = require('../models/ServiceRequest');
const { protect, restrictTo } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  const { type } = req.query;
  const filter = type ? { type } : {};
  const requests = await ServiceRequest.find(filter)
    .populate('requestedBy', 'name avatar')
    .populate('assignedTo', 'name avatar')
    .sort('-createdAt');
  res.json(requests);
});

router.post('/', protect, async (req, res) => {
  const request = await ServiceRequest.create({ ...req.body, requestedBy: req.user._id });
  res.status(201).json(request);
});

router.patch('/:id', protect, async (req, res) => {
  const request = await ServiceRequest.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .populate('requestedBy', 'name avatar');
  res.json(request);
});

router.delete('/:id', protect, restrictTo('admin'), async (req, res) => {
  await ServiceRequest.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;