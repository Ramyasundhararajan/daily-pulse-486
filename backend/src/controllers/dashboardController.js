const Suggestion = require('../models/SuggestionModel');

// @desc    Get dashboard suggestions
// @route   GET /api/dashboard
// @access  Public
const getDashboardSuggestions = async (req, res, next) => {
  try {
    const {
      limit = 10,
      category,
      type,
      featured = 'false'
    } = req.query;

    // Parse limit to number and validate
    const limitNum = Math.min(Math.max(parseInt(limit) || 10, 1), 50);
    
    let suggestions = [];
    let featuredSuggestions = [];
    let categorizedSuggestions = {};

    // Get featured suggestions if requested
    if (featured === 'true') {
      featuredSuggestions = await Suggestion.getFeaturedSuggestions(5);
    }

    // Get suggestions by category if specified
    if (category && category.trim() !== '') {
      suggestions = await Suggestion.getSuggestionsByCategory(category.toLowerCase(), limitNum);
    } else {
      // Get general dashboard suggestions
      suggestions = await Suggestion.getDashboardSuggestions(limitNum);
      
      // Also get categorized suggestions for better dashboard experience
      const categories = ['productivity', 'learning', 'health', 'entertainment', 'business'];
      
      for (const cat of categories) {
        categorizedSuggestions[cat] = await Suggestion.getSuggestionsByCategory(cat, 3);
      }
    }

    // Filter by type if specified
    if (type && type.trim() !== '') {
      suggestions = suggestions.filter(suggestion => 
        suggestion.type === type.toLowerCase()
      );
    }

    // If no suggestions found, create some default suggestions
    if (suggestions.length === 0 && !category) {
      const defaultSuggestions = [
        {
          _id: 'default-1',
          title: 'Start Your Day with Productivity',
          description: 'Begin each morning with a clear plan. Write down your top 3 priorities and tackle them first.',
          category: 'productivity',
          type: 'tip',
          priority: 8,
          tags: ['productivity', 'planning', 'morning-routine'],
          targetAudience: 'all',
          estimatedReadTime: 2,
          views: 145,
          likes: 23,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          _id: 'default-2',
          title: 'Learn Something New Every Day',
          description: 'Dedicate 15-30 minutes daily to learning a new skill or expanding your knowledge.',
          category: 'learning',
          type: 'tip',
          priority: 7,
          tags: ['learning', 'self-improvement', 'growth'],
          targetAudience: 'all',
          estimatedReadTime: 3,
          views: 98,
          likes: 17,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          _id: 'default-3',
          title: 'Take Regular Breaks',
          description: 'Use the Pomodoro technique: work for 25 minutes, then take a 5-minute break.',
          category: 'health',
          type: 'tip',
          priority: 6,
          tags: ['health', 'breaks', 'pomodoro', 'wellbeing'],
          targetAudience: 'all',
          estimatedReadTime: 2,
          views: 76,
          likes: 12,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];
      
      suggestions = defaultSuggestions.slice(0, limitNum);
    }

    // Calculate statistics
    const stats = {
      totalSuggestions: suggestions.length,
      featuredCount: featuredSuggestions.length,
      categoriesAvailable: Object.keys(categorizedSuggestions).length,
      averagePriority: suggestions.length > 0 
        ? (suggestions.reduce((sum, s) => sum + (s.priority || 5), 0) / suggestions.length).toFixed(1)
        : 0
    };

    // Prepare response
    const responseData = {
      suggestions,
      featured: featuredSuggestions,
      categorized: categorizedSuggestions,
      stats,
      filters: {
        appliedCategory: category || null,
        appliedType: type || null,
        limit: limitNum
      },
      availableCategories: ['productivity', 'learning', 'health', 'entertainment', 'business', 'technology', 'finance'],
      availableTypes: ['tip', 'article', 'tool', 'course', 'video', 'book', 'app']
    };

    res.status(200).json({
      success: true,
      data: responseData,
      message: 'Dashboard suggestions retrieved successfully'
    });

  } catch (error) {
    console.error('Error fetching dashboard suggestions:', error);
    next(error);
  }
};

// @desc    Get suggestion by ID and increment views
// @route   GET /api/dashboard/:id
// @access  Public
const getSuggestionById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const suggestion = await Suggestion.findById(id);
    
    if (!suggestion) {
      return res.status(404).json({
        success: false,
        message: 'Suggestion not found'
      });
    }

    if (!suggestion.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Suggestion is no longer available'
      });
    }

    // Increment views
    await suggestion.incrementViews();

    res.status(200).json({
      success: true,
      data: suggestion,
      message: 'Suggestion retrieved successfully'
    });

  } catch (error) {
    console.error('Error fetching suggestion by ID:', error);
    next(error);
  }
};

// @desc    Like a suggestion
// @route   POST /api/dashboard/:id/like
// @access  Public
const likeSuggestion = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const suggestion = await Suggestion.findById(id);
    
    if (!suggestion) {
      return res.status(404).json({
        success: false,
        message: 'Suggestion not found'
      });
    }

    if (!suggestion.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Cannot like an inactive suggestion'
      });
    }

    // Increment likes
    await suggestion.incrementLikes();

    res.status(200).json({
      success: true,
      data: {
        likes: suggestion.likes
      },
      message: 'Suggestion liked successfully'
    });

  } catch (error) {
    console.error('Error liking suggestion:', error);
    next(error);
  }
};

module.exports = {
  getDashboardSuggestions,
  getSuggestionById,
  likeSuggestion
};