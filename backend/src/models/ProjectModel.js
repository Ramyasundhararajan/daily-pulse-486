const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  shortDescription: {
    type: String,
    trim: true,
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  status: {
    type: String,
    required: [true, 'Project status is required'],
    enum: ['planning', 'in-progress', 'completed', 'on-hold', 'cancelled'],
    default: 'planning'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: ['web-development', 'mobile-app', 'desktop-app', 'api', 'machine-learning', 'data-science', 'design', 'research', 'personal', 'client-work'],
    default: 'web-development'
  },
  technologies: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  startDate: {
    type: Date,
    required: [true, 'Start date is required'],
    default: Date.now
  },
  endDate: {
    type: Date
  },
  estimatedDuration: {
    value: {
      type: Number,
      min: [1, 'Duration value must be at least 1']
    },
    unit: {
      type: String,
      enum: ['days', 'weeks', 'months'],
      default: 'weeks'
    }
  },
  progress: {
    type: Number,
    min: [0, 'Progress cannot be less than 0'],
    max: [100, 'Progress cannot exceed 100'],
    default: 0
  },
  milestones: [{
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    dueDate: {
      type: Date
    },
    isCompleted: {
      type: Boolean,
      default: false
    },
    completedAt: {
      type: Date
    }
  }],
  links: {
    repository: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Repository link must be a valid URL'
      }
    },
    liveDemo: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Live demo link must be a valid URL'
      }
    },
    documentation: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Documentation link must be a valid URL'
      }
    }
  },
  images: [{
    url: {
      type: String,
      required: true,
      trim: true
    },
    alt: {
      type: String,
      trim: true
    },
    isMain: {
      type: Boolean,
      default: false
    }
  }],
  client: {
    name: {
      type: String,
      trim: true
    },
    company: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    }
  },
  budget: {
    amount: {
      type: Number,
      min: [0, 'Budget amount cannot be negative']
    },
    currency: {
      type: String,
      default: 'USD',
      uppercase: true
    }
  },
  teamMembers: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    }
  }],
  isPublic: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isArchived: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0,
    min: [0, 'Views cannot be negative']
  },
  likes: {
    type: Number,
    default: 0,
    min: [0, 'Likes cannot be negative']
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [2000, 'Notes cannot exceed 2000 characters']
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for project duration in days
projectSchema.virtual('durationInDays').get(function() {
  if (!this.startDate) return 0;
  const endDate = this.endDate || new Date();
  return Math.ceil((endDate - this.startDate) / (1000 * 60 * 60 * 24));
});

// Virtual for completed milestones count
projectSchema.virtual('completedMilestones').get(function() {
  return this.milestones ? this.milestones.filter(m => m.isCompleted).length : 0;
});

// Virtual for total milestones count
projectSchema.virtual('totalMilestones').get(function() {
  return this.milestones ? this.milestones.length : 0;
});

// Virtual for milestone completion percentage
projectSchema.virtual('milestoneProgress').get(function() {
  if (!this.milestones || this.milestones.length === 0) return 0;
  return Math.round((this.completedMilestones / this.totalMilestones) * 100);
});

// Virtual for project status display
projectSchema.virtual('statusDisplay').get(function() {
  return this.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
});

// Virtual for main image
projectSchema.virtual('mainImage').get(function() {
  if (!this.images || this.images.length === 0) return null;
  const mainImg = this.images.find(img => img.isMain);
  return mainImg || this.images[0];
});

// Indexes for better query performance
projectSchema.index({ status: 1, isArchived: 1 });
projectSchema.index({ category: 1, isPublic: 1 });
projectSchema.index({ isFeatured: 1, isPublic: 1 });
projectSchema.index({ technologies: 1 });
projectSchema.index({ tags: 1 });
projectSchema.index({ createdAt: -1 });
projectSchema.index({ priority: 1, status: 1 });

// Static method to get public projects
projectSchema.statics.getPublicProjects = function(options = {}) {
  const {
    limit = 20,
    skip = 0,
    status,
    category,
    featured = false,
    sortBy = 'createdAt',
    sortOrder = -1
  } = options;

  const query = {
    isPublic: true,
    isArchived: false
  };

  if (status) query.status = status;
  if (category) query.category = category;
  if (featured) query.isFeatured = true;

  const sortOptions = {};
  sortOptions[sortBy] = sortOrder;

  return this.find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(limit)
    .select('-notes -__v')
    .lean();
};

// Static method to get project statistics
projectSchema.statics.getProjectStats = function() {
  return this.aggregate([
    {
      $match: {
        isArchived: false
      }
    },
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        completed: {
          $sum: {
            $cond: [{ $eq: ['$status', 'completed'] }, 1, 0]
          }
        },
        inProgress: {
          $sum: {
            $cond: [{ $eq: ['$status', 'in-progress'] }, 1, 0]
          }
        },
        planning: {
          $sum: {
            $cond: [{ $eq: ['$status', 'planning'] }, 1, 0]
          }
        },
        averageProgress: { $avg: '$progress' },
        totalViews: { $sum: '$views' },
        totalLikes: { $sum: '$likes' }
      }
    }
  ]);
};

// Instance method to increment views
projectSchema.methods.incrementViews = function() {
  this.views = (this.views || 0) + 1;
  return this.save();
};

// Instance method to toggle like
projectSchema.methods.toggleLike = function() {
  this.likes = (this.likes || 0) + 1;
  return this.save();
};

// Instance method to complete milestone
projectSchema.methods.completeMilestone = function(milestoneId) {
  const milestone = this.milestones.id(milestoneId);
  if (milestone) {
    milestone.isCompleted = true;
    milestone.completedAt = new Date();
  }
  return this.save();
};

module.exports = mongoose.model('Project', projectSchema);