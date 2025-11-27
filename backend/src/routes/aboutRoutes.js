const express = require('express');
const {
  getAboutInfo,
  submitTestimonial,
  getContactInfo
} = require('../controllers/aboutController');

const router = express.Router();

// @route   GET /api/about
// @desc    Get about me information
// @access  Public
router.get('/', getAboutInfo);

// @route   GET /api/about/contact
// @desc    Get contact information
// @access  Public
router.get('/contact', getContactInfo);

// @route   POST /api/about/testimonial
// @desc    Submit a testimonial
// @access  Public
// Body: { name, title?, company?, message, rating?, email? }
router.post('/testimonial', submitTestimonial);

module.exports = router;