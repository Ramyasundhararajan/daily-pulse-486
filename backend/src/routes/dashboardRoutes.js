const express = require('express');
const {
  getDashboardSuggestions,
  getSuggestionById,
  likeSuggestion
} = require('../controllers/dashboardController');

const router = express.Router();

// @route   GET /api/dashboard
// @desc    Get dashboard suggestions
// @access  Public
// Query parameters:
//   - limit: number of suggestions (default: 10, max: 50)
//   - category: filter by category
//   - type: filter by type
//   - featured: 'true' to include featured suggestions
router.get('/', getDashboardSuggestions);

// @route   GET /api/dashboard/:id
// @desc    Get suggestion by ID and increment views
// @access  Public
router.get('/:id', getSuggestionById);

// @route   POST /api/dashboard/:id/like
// @desc    Like a suggestion
// @access  Public
router.post('/:id/like', likeSuggestion);

module.exports = router;