const Skill = require('../models/SkillModel');

// @desc    Get all skills
// @route   GET /api/skills
// @access  Public
const getSkills = async (req, res, next) => {
  try {
    const {
      category = 'all',
      featured = 'false',
      limit = 50,
      sortBy = 'priority',
      sortOrder = 'desc',
      search
    } = req.query;

    // Parse and validate limit
    const limitNum = Math.min(Math.max(1, parseInt(limit)), 100);
    
    let skills = [];
    let featuredSkills = [];
    let skillsByCategory = {};
    
    // Get featured skills if requested
    if (featured === 'true') {
      featuredSkills = await Skill.getFeaturedSkills(10);
    }
    
    // Get skills by category or all skills
    const sortOrderNum = sortOrder === 'desc' ? -1 : 1;
    const queryOptions = {
      limit: limitNum,
      sortBy,
      sortOrder: sortOrderNum
    };
    
    skills = await Skill.getSkillsByCategory(category, queryOptions);
    
    // Apply search filter if provided
    if (search && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      skills = skills.filter(skill => 
        searchRegex.test(skill.name) ||
        searchRegex.test(skill.description) ||
        (skill.tags && skill.tags.some(tag => searchRegex.test(tag)))
      );
    }
    
    // Get skills grouped by category for overview
    const categories = [
      'programming-languages',
      'web-development', 
      'backend-development',
      'frontend-development',
      'database',
      'devops',
      'cloud',
      'design',
      'tools'
    ];
    
    for (const cat of categories) {
      skillsByCategory[cat] = await Skill.getSkillsByCategory(cat, { limit: 8 });
    }
    
    // If no skills found, create sample skills data
    if (skills.length === 0 && !search && category === 'all') {
      const sampleSkills = [
        {
          _id: 'skill-1',
          name: 'JavaScript',
          category: 'programming-languages',
          proficiencyLevel: 'advanced',
          proficiencyPercentage: 85,
          yearsOfExperience: 4,
          description: 'Modern JavaScript including ES6+, asynchronous programming, and DOM manipulation.',
          tags: ['es6', 'async', 'dom', 'nodejs'],
          projects: [
            {
              name: 'E-commerce Platform',
              description: 'Built interactive frontend with vanilla JS'
            },
            {
              name: 'Task Management App',
              description: 'Real-time updates using WebSocket'
            }
          ],
          certifications: [],
          icon: 'fab fa-js-square',
          color: '#F7DF1E',
          priority: 9,
          isActive: true,
          isVisible: true,
          isFeatured: true,
          lastUsed: new Date('2024-03-15'),
          createdAt: new Date('2023-01-01'),
          updatedAt: new Date('2024-03-15')
        },
        {
          _id: 'skill-2',
          name: 'React',
          category: 'frontend-development',
          proficiencyLevel: 'advanced',
          proficiencyPercentage: 80,
          yearsOfExperience: 3,
          description: 'Building modern web applications with React, including hooks, context, and state management.',
          tags: ['jsx', 'hooks', 'redux', 'context'],
          projects: [
            {
              name: 'Dashboard App',
              description: 'Complex dashboard with multiple components'
            }
          ],
          certifications: [
            {
              name: 'React Developer Certification',
              issuer: 'Meta',
              issueDate: new Date('2023-06-15'),
              isActive: true
            }
          ],
          icon: 'fab fa-react',
          color: '#61DAFB',
          priority: 8,
          isActive: true,
          isVisible: true,
          isFeatured: true,
          lastUsed: new Date('2024-03-14'),
          createdAt: new Date('2023-02-01'),
          updatedAt: new Date('2024-03-14')
        },
        {
          _id: 'skill-3',
          name: 'Node.js',
          category: 'backend-development',
          proficiencyLevel: 'intermediate',
          proficiencyPercentage: 75,
          yearsOfExperience: 2.5,
          description: 'Server-side JavaScript development with Express.js, API design, and database integration.',
          tags: ['express', 'api', 'mongodb', 'jwt'],
          projects: [
            {
              name: 'REST API',
              description: 'Full-featured REST API with authentication'
            }
          ],
          certifications: [],
          icon: 'fab fa-node-js',
          color: '#339933',
          priority: 8,
          isActive: true,
          isVisible: true,
          isFeatured: true,
          lastUsed: new Date('2024-03-13'),
          createdAt: new Date('2023-03-01'),
          updatedAt: new Date('2024-03-13')
        },
        {
          _id: 'skill-4',
          name: 'MongoDB',
          category: 'database',
          proficiencyLevel: 'intermediate',
          proficiencyPercentage: 70,
          yearsOfExperience: 2,
          description: 'NoSQL database design, aggregation pipelines, and performance optimization.',
          tags: ['nosql', 'mongoose', 'aggregation', 'indexing'],
          projects: [
            {
              name: 'Social Media App',
              description: 'Complex data modeling and queries'
            }
          ],
          certifications: [],
          icon: 'fas fa-database',
          color: '#47A248',
          priority: 7,
          isActive: true,
          isVisible: true,
          isFeatured: false,
          lastUsed: new Date('2024-03-12'),
          createdAt: new Date('2023-04-01'),
          updatedAt: new Date('2024-03-12')
        },
        {
          _id: 'skill-5',
          name: 'HTML5',
          category: 'web-development',
          proficiencyLevel: 'expert',
          proficiencyPercentage: 95,
          yearsOfExperience: 5,
          description: 'Semantic HTML5, accessibility best practices, and modern web standards.',
          tags: ['semantic', 'accessibility', 'seo', 'forms'],
          projects: [
            {
              name: 'Corporate Website',
              description: 'Fully accessible and SEO-optimized site'
            }
          ],
          certifications: [],
          icon: 'fab fa-html5',
          color: '#E34F26',
          priority: 7,
          isActive: true,
          isVisible: true,
          isFeatured: false,
          lastUsed: new Date('2024-03-16'),
          createdAt: new Date('2022-06-01'),
          updatedAt: new Date('2024-03-16')
        },
        {
          _id: 'skill-6',
          name: 'CSS3',
          category: 'web-development',
          proficiencyLevel: 'advanced',
          proficiencyPercentage: 85,
          yearsOfExperience: 4.5,
          description: 'Advanced CSS including Flexbox, Grid, animations, and responsive design.',
          tags: ['flexbox', 'grid', 'animations', 'responsive'],
          projects: [
            {
              name: 'Portfolio Website',
              description: 'Custom animations and responsive layout'
            }
          ],
          certifications: [],
          icon: 'fab fa-css3-alt',
          color: '#1572B6',
          priority: 7,
          isActive: true,
          isVisible: true,
          isFeatured: false,
          lastUsed: new Date('2024-03-16'),
          createdAt: new Date('2022-06-01'),
          updatedAt: new Date('2024-03-16')
        }
      ];
      
      skills = sampleSkills;
    }
    
    // Get skills statistics
    const stats = await Skill.getSkillsStats();
    const topSkills = await Skill.getTopSkills(5);
    
    // Calculate overall statistics
    const overallStats = {
      totalSkills: skills.length,
      averageProficiency: skills.length > 0 ?
        Math.round(skills.reduce((sum, skill) => sum + (skill.proficiencyPercentage || 0), 0) / skills.length) : 0,
      expertLevel: skills.filter(skill => skill.proficiencyLevel === 'expert').length,
      advancedLevel: skills.filter(skill => skill.proficiencyLevel === 'advanced').length,
      intermediateLevel: skills.filter(skill => skill.proficiencyLevel === 'intermediate').length,
      beginnerLevel: skills.filter(skill => skill.proficiencyLevel === 'beginner').length,
      totalExperience: skills.reduce((sum, skill) => sum + (skill.yearsOfExperience || 0), 0),
      categoriesCount: stats.length || 0,
      featuredCount: featuredSkills.length
    };
    
    const responseData = {
      skills,
      featured: featuredSkills,
      categorized: skillsByCategory,
      topSkills,
      stats: overallStats,
      categoryStats: stats,
      filters: {
        appliedCategory: category,
        featured: featured === 'true',
        search: search || '',
        sortBy,
        sortOrder,
        limit: limitNum
      },
      availableFilters: {
        categories: [
          { value: 'all', label: 'All Skills' },
          { value: 'programming-languages', label: 'Programming Languages' },
          { value: 'web-development', label: 'Web Development' },
          { value: 'frontend-development', label: 'Frontend Development' },
          { value: 'backend-development', label: 'Backend Development' },
          { value: 'database', label: 'Database' },
          { value: 'devops', label: 'DevOps' },
          { value: 'cloud', label: 'Cloud' },
          { value: 'design', label: 'Design' },
          { value: 'tools', label: 'Tools' }
        ],
        proficiencyLevels: [
          { value: 'beginner', label: 'Beginner' },
          { value: 'intermediate', label: 'Intermediate' },
          { value: 'advanced', label: 'Advanced' },
          { value: 'expert', label: 'Expert' }
        ],
        sortOptions: [
          { value: 'priority', label: 'Priority' },
          { value: 'proficiencyPercentage', label: 'Proficiency Level' },
          { value: 'yearsOfExperience', label: 'Years of Experience' },
          { value: 'name', label: 'Name' },
          { value: 'lastUsed', label: 'Last Used' },
          { value: 'createdAt', label: 'Date Added' }
        ]
      }
    };
    
    res.status(200).json({
      success: true,
      data: responseData,
      message: 'Skills retrieved successfully'
    });
    
  } catch (error) {
    console.error('Error fetching skills:', error);
    next(error);
  }
};

// @desc    Get single skill by ID
// @route   GET /api/skills/:id
// @access  Public
const getSkillById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const skill = await Skill.findById(id);
    
    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    if (!skill.isActive || !skill.isVisible) {
      return res.status(404).json({
        success: false,
        message: 'Skill is not available'
      });
    }

    res.status(200).json({
      success: true,
      data: skill,
      message: 'Skill retrieved successfully'
    });

  } catch (error) {
    console.error('Error fetching skill by ID:', error);
    next(error);
  }
};

// @desc    Get skills by category
// @route   GET /api/skills/category/:category
// @access  Public
const getSkillsByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;
    const { limit = 20 } = req.query;
    
    const limitNum = Math.min(Math.max(1, parseInt(limit)), 50);
    
    const skills = await Skill.getSkillsByCategory(category, { limit: limitNum });
    
    const categoryStats = {
      category,
      totalSkills: skills.length,
      averageProficiency: skills.length > 0 ?
        Math.round(skills.reduce((sum, skill) => sum + skill.proficiencyPercentage, 0) / skills.length) : 0,
      totalExperience: skills.reduce((sum, skill) => sum + (skill.yearsOfExperience || 0), 0)
    };
    
    res.status(200).json({
      success: true,
      data: {
        skills,
        stats: categoryStats
      },
      message: `Skills in ${category} category retrieved successfully`
    });
    
  } catch (error) {
    console.error('Error fetching skills by category:', error);
    next(error);
  }
};

module.exports = {
  getSkills,
  getSkillById,
  getSkillsByCategory
};