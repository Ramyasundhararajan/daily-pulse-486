const express = require('express');
const {
  getSkills,
  getSkillById,
  getSkillsByCategory
} = require('../controllers/skillController');

const router = express.Router();

// @route   GET /api/skills
// @desc    Get all skills
// @access  Public
// Query parameters:
//   - category: filter by category (default: 'all')
//   - featured: 'true' to include featured skills
//   - limit: number of skills to return (default: 50, max: 100)
//   - sortBy: sort field (priority, proficiencyPercentage, yearsOfExperience, name, lastUsed, createdAt)
//   - sortOrder: 'asc' or 'desc' (default: 'desc')
//   - search: search in skill name, description, and tags
router.get('/', getSkills);

// @route   GET /api/skills/category/:category
// @desc    Get skills by specific category
// @access  Public
router.get('/category/:category', getSkillsByCategory);

// @route   GET /api/skills/:id
// @desc    Get single skill by ID
// @access  Public
router.get('/:id', getSkillById);

module.exports = router;