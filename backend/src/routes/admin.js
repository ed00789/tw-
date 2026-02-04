const express = require('express');
const User = require('../models/User');
const ScrapeLog = require('../models/ScrapeLog');
const { requireAuth, requireAdmin } = require('../utils/auth');

const router = express.Router();

router.get('/logs', requireAuth, requireAdmin, async (req, res) => {
  const logs = await ScrapeLog.find().sort({ createdAt: -1 }).limit(100);
  res.json(logs);
});

router.get('/users', requireAuth, requireAdmin, async (req, res) => {
  const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
  res.json(users);
});

module.exports = router;
