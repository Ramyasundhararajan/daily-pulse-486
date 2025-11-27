const Home = require('../models/HomeModel');

// @desc    Get home page data
// @route   GET /api/home
// @access  Public
const getHomeData = async (req, res, next) => {
  try {
    // Fetch home data from database
    let homeData = await Home.getHomeData();
    
    // If no home data exists, create default data
    if (!homeData) {
      const defaultHomeData = new Home({
        title: 'Welcome to Our Platform',
        description: 'Discover amazing content and connect with our community. We provide the best experience for our users.',
        featuredContent: [
          {
            title: 'Getting Started',
            description: 'Learn how to make the most of our platform',
            imageUrl: '/images/getting-started.jpg',
            link: '/getting-started'
          },
          {
            title: 'Latest Updates',
            description: 'Check out our newest features and improvements',
            imageUrl: '/images/updates.jpg',
            link: '/updates'
          },
          {
            title: 'Community',
            description: 'Join our vibrant community of users',
            imageUrl: '/images/community.jpg',
            link: '/community'
          }
        ],
        announcements: [
          {
            message: 'Welcome to our new platform! We\'re excited to have you here.',
            type: 'success',
            isActive: true
          }
        ],
        statistics: {
          totalUsers: 1250,
          totalContent: 5420,
          monthlyActive: 890
        },
        isActive: true
      });
      
      homeData = await defaultHomeData.save();
    }
    
    // Filter active announcements
    const activeAnnouncements = homeData.announcements ? 
      homeData.announcements.filter(announcement => announcement.isActive) : [];
    
    // Prepare response data
    const responseData = {
      title: homeData.title,
      description: homeData.description,
      featuredContent: homeData.featuredContent || [],
      announcements: activeAnnouncements,
      statistics: homeData.statistics || {
        totalUsers: 0,
        totalContent: 0,
        monthlyActive: 0
      },
      lastUpdated: homeData.updatedAt
    };
    
    res.status(200).json({
      success: true,
      data: responseData,
      message: 'Home data retrieved successfully'
    });
    
  } catch (error) {
    console.error('Error fetching home data:', error);
    next(error);
  }
};

// @desc    Update home page data
// @route   PUT /api/home
// @access  Private (Admin)
const updateHomeData = async (req, res, next) => {
  try {
    const {
      title,
      description,
      featuredContent,
      announcements,
      statistics
    } = req.body;
    
    // Find existing home data or create new
    let homeData = await Home.findOne({ isActive: true });
    
    if (!homeData) {
      homeData = new Home({ isActive: true });
    }
    
    // Update fields if provided
    if (title !== undefined) homeData.title = title;
    if (description !== undefined) homeData.description = description;
    if (featuredContent !== undefined) homeData.featuredContent = featuredContent;
    if (announcements !== undefined) homeData.announcements = announcements;
    if (statistics !== undefined) homeData.statistics = { ...homeData.statistics, ...statistics };
    
    const updatedHomeData = await homeData.save();
    
    res.status(200).json({
      success: true,
      data: updatedHomeData,
      message: 'Home data updated successfully'
    });
    
  } catch (error) {
    console.error('Error updating home data:', error);
    next(error);
  }
};

// @desc    Add new announcement
// @route   POST /api/home/announcement
// @access  Private (Admin)
const addAnnouncement = async (req, res, next) => {
  try {
    const { message, type = 'info' } = req.body;
    
    if (!message || message.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Announcement message is required'
      });
    }
    
    let homeData = await Home.findOne({ isActive: true });
    
    if (!homeData) {
      return res.status(404).json({
        success: false,
        message: 'Home data not found'
      });
    }
    
    await homeData.addAnnouncement(message.trim(), type);
    
    res.status(201).json({
      success: true,
      message: 'Announcement added successfully'
    });
    
  } catch (error) {
    console.error('Error adding announcement:', error);
    next(error);
  }
};

module.exports = {
  getHomeData,
  updateHomeData,
  addAnnouncement
};