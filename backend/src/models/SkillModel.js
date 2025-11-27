const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Skill name is required'],
    trim: true,
    maxlength: [50, 'Skill name cannot exceed 50 characters']
  },
  category: {
    type: String,
    required: [true, 'Skill category is required'],
    enum: [
      'programming-languages',
      'web-development',
      'mobile-development',
      'backend-development',
      'frontend-development',
      'database',
      'devops',
      'cloud',
      'design',
      'tools',
      'frameworks',
      'soft-skills',
      'other'
    ],
    default: 'programming-languages'
  },
  proficiencyLevel: {
    type: String,
    required: [true, 'Proficiency level is required'],
    enum: ['beginner', 'intermediate', 'advanced', 'expert'],
    default: 'beginner'
  },
  proficiencyPercentage: {
    type: Number,
    required: [true, 'Proficiency percentage is required'],
    min: [0, 'Proficiency percentage cannot be less than 0'],
    max: [100, 'Proficiency percentage cannot exceed 100'],
    default: 0
  },
  yearsOfExperience: {
    type: Number,
    min: [0, 'Years of experience cannot be negative'],
    max: [50, 'Years of experience cannot exceed 50'],
    default: 0
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  projects: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    url: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Project URL must be a valid URL'
      }
    },
    completedAt: {
      type: Date
    }
  }],
  certifications: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    issuer: {
      type: String,
      required: true,
      trim: true
    },
    issueDate: {
      type: Date
    },
    expiryDate: {
      type: Date
    },
    credentialId: {
      type: String,
      trim: true
    },
    credentialUrl: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Credential URL must be a valid URL'
      }
    },
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  icon: {
    type: String,
    trim: true
  },
  color: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        if (!v) return true;
        return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(v);
      },
      message: 'Color must be a valid hex color code'
    }
  },
  priority: {
    type: Number,
    min: [1, 'Priority must be at least 1'],
    max: [10, 'Priority cannot exceed 10'],
    default: 5
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isVisible: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  learningResources: [{
    type: {
      type: String,
      enum: ['book', 'course', 'tutorial', 'documentation', 'video', 'article'],
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    url: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Resource URL must be a valid URL'
      }
    },
    isCompleted: {
      type: Boolean,
      default: false
    },
    completedAt: {
      type: Date
    }
  }],
  lastUsed: {
    type: Date,
    default: Date.now
  },
  firstLearnedAt: {
    type: Date
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for skill level display
skillSchema.virtual('levelDisplay').get(function() {
  return this.proficiencyLevel.charAt(0).toUpperCase() + this.proficiencyLevel.slice(1);
});

// Virtual for active certifications count
skillSchema.virtual('activeCertificationsCount').get(function() {
  return this.certifications ? this.certifications.filter(cert => cert.isActive).length : 0;
});

// Virtual for completed projects count
skillSchema.virtual('completedProjectsCount').get(function() {
  return this.projects ? this.projects.length : 0;
});

// Virtual for learning progress
skillSchema.virtual('learningProgress').get(function() {
  if (!this.learningResources || this.learningResources.length === 0) return 0;
  const completed = this.learningResources.filter(resource => resource.isCompleted).length;
  return Math.round((completed / this.learningResources.length) * 100);
});

// Virtual for category display
skillSchema.virtual('categoryDisplay').get(function() {
  return this.category.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
});

// Indexes for better query performance
skillSchema.index({ category: 1, isActive: 1 });
skillSchema.index({ proficiencyLevel: 1, isVisible: 1 });
skillSchema.index({ isFeatured: 1, isActive: 1 });
skillSchema.index({ priority: -1, proficiencyPercentage: -1 });
skillSchema.index({ tags: 1 });
skillSchema.index({ name: 'text', description: 'text' });

// Static method to get skills by category
skillSchema.statics.getSkillsByCategory = function(category, options = {}) {
  const { limit = 20, sortBy = 'priority', sortOrder = -1 } = options;
  
  const query = {
    isActive: true,
    isVisible: true
  };
  
  if (category && category !== 'all') {
    query.category = category;
  }
  
  const sortOptions = {};
  sortOptions[sortBy] = sortOrder;
  
  return this.find(query)
    .sort(sortOptions)
    .limit(limit)
    .select('-__v')
    .lean();
};

// Static method to get featured skills
skillSchema.statics.getFeaturedSkills = function(limit = 10) {
  return this.find({
    isActive: true,
    isVisible: true,
    isFeatured: true
  })
  .sort({ priority: -1, proficiencyPercentage: -1 })
  .limit(limit)
  .select('-__v')
  .lean();
};

// Static method to get skills statistics
skillSchema.statics.getSkillsStats = function() {
  return this.aggregate([
    {
      $match: {
        isActive: true,
        isVisible: true
      }
    },
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 },
        averageProficiency: { $avg: '$proficiencyPercentage' },
        totalExperience: { $sum: '$yearsOfExperience' }
      }
    },
    {
      $sort: { count: -1 }
    }
  ]);
};

// Static method to get top skills
skillSchema.statics.getTopSkills = function(limit = 5) {
  return this.find({
    isActive: true,
    isVisible: true
  })
  .sort({ proficiencyPercentage: -1, priority: -1 })
  .limit(limit)
  .select('name proficiencyPercentage proficiencyLevel category icon color')
  .lean();
};

// Instance method to update proficiency
skillSchema.methods.updateProficiency = function(percentage, level) {
  this.proficiencyPercentage = percentage;
  if (level) {
    this.proficiencyLevel = level;
  }
  this.lastUsed = new Date();
  return this.save();
};

// Instance method to add project
skillSchema.methods.addProject = function(projectData) {
  this.projects.push(projectData);
  return this.save();
};

// Instance method to add certification
skillSchema.methods.addCertification = function(certData) {
  this.certifications.push(certData);
  return this.save();
};

module.exports = mongoose.model('Skill', skillSchema);