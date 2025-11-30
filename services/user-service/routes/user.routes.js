const express = require('express');
const UserProfile = require('../models/UserProfile');
const router = express.Router();

// Get user profile
router.get('/profile', async (req, res) => {
  try {
    let profile = await UserProfile.findOne({ userId: req.userId });

    if (!profile) {
      // Create default profile if not exists
      profile = new UserProfile({ userId: req.userId });
      await profile.save();
    }

    res.json(profile);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Update user profile
router.put('/profile', async (req, res) => {
  try {
    const { fullName, phone, address, avatar, currency, language, budgetLimit } = req.body;

    const profile = await UserProfile.findOneAndUpdate(
      { userId: req.userId },
      {
        fullName,
        phone,
        address,
        avatar,
        currency,
        language,
        budgetLimit,
        updatedAt: Date.now()
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.json(profile);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Get user settings
router.get('/settings', async (req, res) => {
  try {
    let profile = await UserProfile.findOne({ userId: req.userId });

    if (!profile) {
      profile = new UserProfile({ userId: req.userId });
      await profile.save();
    }

    res.json({
      currency: profile.currency,
      language: profile.language,
      budgetLimit: profile.budgetLimit,
      notifications: profile.notifications
    });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Update user settings
router.put('/settings', async (req, res) => {
  try {
    const { currency, language, budgetLimit, notifications } = req.body;

    const updateData = { updatedAt: Date.now() };
    if (currency) updateData.currency = currency;
    if (language) updateData.language = language;
    if (budgetLimit !== undefined) updateData.budgetLimit = budgetLimit;
    if (notifications) updateData.notifications = notifications;

    const profile = await UserProfile.findOneAndUpdate(
      { userId: req.userId },
      updateData,
      { new: true, upsert: true, runValidators: true }
    );

    res.json({
      currency: profile.currency,
      language: profile.language,
      budgetLimit: profile.budgetLimit,
      notifications: profile.notifications
    });
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

module.exports = router;

