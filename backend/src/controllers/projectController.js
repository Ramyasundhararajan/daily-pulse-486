const Project = require('../models/ProjectModel');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
const getProjects = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      status,
      category,
      featured,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      search
    } = req.query;

    // Parse and validate pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(Math.max(1, parseInt(limit)), 50);
    const skip = (pageNum - 1) * limitNum;

    // Build query options
    const queryOptions = {
      limit: limitNum,
      skip,
      sortBy,
      sortOrder: sortOrder === 'desc' ? -1 : 1
    };

    if (status && status !== 'all') {
      queryOptions.status = status;
    }

    if (category && category !== 'all') {
      queryOptions.category = category;
    }

    if (featured === 'true') {
      queryOptions.featured = true;
    }

    // Get projects
    let projects = await Project.getPublicProjects(queryOptions);

    // Apply search filter if provided
    if (search && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      projects = projects.filter(project => 
        searchRegex.test(project.title) ||
        searchRegex.test(project.description) ||
        searchRegex.test(project.shortDescription) ||
        (project.technologies && project.technologies.some(tech => searchRegex.test(tech))) ||
        (project.tags && project.tags.some(tag => searchRegex.test(tag)))
      );
    }

    // If no projects found, create some sample projects
    if (projects.length === 0 && !search && !status && !category) {
      const sampleProjects = [
        {
          _id: 'sample-1',
          title: 'Portfolio Website',
          description: 'A modern, responsive portfolio website built with React and Node.js. Features include project showcases, contact forms, and an admin panel for content management.',
          shortDescription: 'Modern portfolio website with React and Node.js',
          status: 'completed',
          priority: 'high',
          category: 'web-development',
          technologies: ['react', 'nodejs', 'mongodb', 'express', 'css3'],
          tags: ['portfolio', 'responsive', 'modern'],
          startDate: new Date('2024-01-15'),
          endDate: new Date('2024-02-28'),
          progress: 100,
          milestones: [
            {
              title: 'Design Mockups',
              isCompleted: true,
              completedAt: new Date('2024-01-22')
            },
            {
              title: 'Frontend Development',
              isCompleted: true,
              completedAt: new Date('2024-02-15')
            },
            {
              title: 'Backend API',
              isCompleted: true,
              completedAt: new Date('2024-02-25')
            }
          ],
          links: {
            repository: 'https://github.com/user/portfolio',
            liveDemo: 'https://portfolio.example.com'
          },
          isPublic: true,
          isFeatured: true,
          views: 245,
          likes: 18,
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-02-28')
        },
        {
          _id: 'sample-2',
          title: 'Task Management App',
          description: 'A comprehensive task management application with team collaboration features, real-time updates, and advanced filtering options.',
          shortDescription: 'Team collaboration task management app',
          status: 'in-progress',
          priority: 'medium',
          category: 'web-development',
          technologies: ['vue', 'nodejs', 'postgresql', 'socket.io'],
          tags: ['productivity', 'collaboration', 'real-time'],
          startDate: new Date('2024-02-01'),
          progress: 65,
          milestones: [
            {
              title: 'User Authentication',
              isCompleted: true,
              completedAt: new Date('2024-02-10')
            },
            {
              title: 'Task CRUD Operations',
              isCompleted: true,
              completedAt: new Date('2024-02-20')
            },
            {
              title: 'Team Features',
              isCompleted: false
            }
          ],
          links: {
            repository: 'https://github.com/user/task-app'
          },
          isPublic: true,
          isFeatured: false,
          views: 128,
          likes: 9,
          createdAt: new Date('2024-02-01'),
          updatedAt: new Date('2024-03-15')
        },
        {
          _id: 'sample-3',
          title: 'Weather Dashboard',
          description: 'A beautiful weather dashboard that displays current conditions, forecasts, and weather maps using multiple weather APIs.',
          shortDescription: 'Beautiful weather dashboard with forecasts',
          status: 'completed',
          priority: 'low',
          category: 'web-development',
          technologies: ['javascript', 'html5', 'css3', 'api'],
          tags: ['weather', 'dashboard', 'api-integration'],
          startDate: new Date('2024-01-05'),
          endDate: new Date('2024-01-20'),
          progress: 100,
          milestones: [
            {
              title: 'API Integration',
              isCompleted: true,
              completedAt: new Date('2024-01-10')
            },
            {
              title: 'UI Design',
              isCompleted: true,
              completedAt: new Date('2024-01-18')
            }
          ],
          links: {
            repository: 'https://github.com/user/weather-dashboard',
            liveDemo: 'https://weather.example.com'
          },
          isPublic: true,
          isFeatured: false,
          views: 89,
          likes: 12,
          createdAt: new Date('2024-01-05'),
          updatedAt: new Date('2024-01-20')
        }
      ];

      projects = sampleProjects.slice(0, limitNum);
    }

    // Get project statistics
    const stats = await Project.getProjectStats();
    const projectStats = stats[0] || {
      total: projects.length,
      completed: projects.filter(p => p.status === 'completed').length,
      inProgress: projects.filter(p => p.status === 'in-progress').length,
      planning: projects.filter(p => p.status === 'planning').length,
      averageProgress: projects.length > 0 ? 
        projects.reduce((sum, p) => sum + (p.progress || 0), 0) / projects.length : 0,
      totalViews: projects.reduce((sum, p) => sum + (p.views || 0), 0),
      totalLikes: projects.reduce((sum, p) => sum + (p.likes || 0), 0)
    };

    // Prepare pagination info
    const totalProjects = projectStats.total;
    const totalPages = Math.ceil(totalProjects / limitNum);
    const hasNextPage = pageNum < totalPages;
    const hasPrevPage = pageNum > 1;

    const responseData = {
      projects,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalProjects,
        hasNextPage,
        hasPrevPage,
        limit: limitNum
      },
      stats: projectStats,
      filters: {
        status: status || 'all',
        category: category || 'all',
        featured: featured === 'true',
        search: search || '',
        sortBy,
        sortOrder
      },
      availableFilters: {
        statuses: ['all', 'planning', 'in-progress', 'completed', 'on-hold'],
        categories: ['all', 'web-development', 'mobile-app', 'desktop-app', 'api', 'machine-learning', 'data-science', 'design', 'research'],
        sortOptions: [
          { value: 'createdAt', label: 'Date Created' },
          { value: 'updatedAt', label: 'Last Updated' },
          { value: 'title', label: 'Title' },
          { value: 'progress', label: 'Progress' },
          { value: 'views', label: 'Views' },
          { value: 'likes', label: 'Likes' }
        ]
      }
    };

    res.status(200).json({
      success: true,
      data: responseData,
      message: 'Projects retrieved successfully'
    });

  } catch (error) {
    console.error('Error fetching projects:', error);
    next(error);
  }
};

// @desc    Get single project by ID
// @route   GET /api/projects/:id
// @access  Public
const getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const project = await Project.findById(id);
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    if (!project.isPublic) {
      return res.status(404).json({
        success: false,
        message: 'Project is not publicly available'
      });
    }

    // Increment views
    await project.incrementViews();

    res.status(200).json({
      success: true,
      data: project,
      message: 'Project retrieved successfully'
    });

  } catch (error) {
    console.error('Error fetching project by ID:', error);
    next(error);
  }
};

// @desc    Like a project
// @route   POST /api/projects/:id/like
// @access  Public
const likeProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const project = await Project.findById(id);
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    if (!project.isPublic) {
      return res.status(400).json({
        success: false,
        message: 'Cannot like a private project'
      });
    }

    // Increment likes
    await project.toggleLike();

    res.status(200).json({
      success: true,
      data: {
        likes: project.likes
      },
      message: 'Project liked successfully'
    });

  } catch (error) {
    console.error('Error liking project:', error);
    next(error);
  }
};

module.exports = {
  getProjects,
  getProjectById,
  likeProject
};