const express = require('express');
const {
  getProjects,
  getProjectById,
  likeProject
} = require('../controllers/projectController');

const router = express.Router();

// @route   GET /api/projects
// @desc    Get all projects
// @access  Public
// Query parameters:
//   - page: page number (default: 1)
//   - limit: projects per page (default: 12, max: 50)
//   - status: filter by status (planning, in-progress, completed, on-hold, all)
//   - category: filter by category
//   - featured: 'true' to get only featured projects
//   - sortBy: sort field (createdAt, updatedAt, title, progress, views, likes)
//   - sortOrder: 'asc' or 'desc' (default: desc)
//   - search: search in title, description, technologies, and tags
router.get('/', getProjects);

// @route   GET /api/projects/:id
// @desc    Get single project by ID and increment views
// @access  Public
router.get('/:id', getProjectById);

// @route   POST /api/projects/:id/like
// @desc    Like a project
// @access  Public
router.post('/:id/like', likeProject);

module.exports = router;