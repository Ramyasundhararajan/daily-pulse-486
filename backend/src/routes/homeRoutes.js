const express = require('express');
const {
  getHomeData,
  updateHomeData,
  addAnnouncement
} = require('../controllers/homeController');

const router = express.Router();

// @route   GET /api/home
// @desc    Get home page data
// @access  Public
router.get('/', getHomeData);

// @route   PUT /api/home
// @desc    Update home page data
// @access  Private (Admin)
// Note: Add authentication middleware here when implemented
// router.put('/', authMiddleware, adminMiddleware, updateHomeData);
router.put('/', updateHomeData);

// @route   POST /api/home/announcement
// @desc    Add new announcement
// @access  Private (Admin)
// Note: Add authentication middleware here when implemented
// router.post('/announcement', authMiddleware, adminMiddleware, addAnnouncement);
router.post('/announcement', addAnnouncement);

module.exports = router;