const mongoose = require('mongoose');

const suggestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [300, 'Description cannot exceed 300 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['productivity', 'learning', 'health', 'entertainment', 'business', 'technology', 'finance'],
    default: 'productivity'
  },
  type: {
    type: String,
    required: [true, 'Type is required'],
    enum: ['tip', 'article', 'tool', 'course', 'video', 'book', 'app'],
    default: 'tip'
  },
  priority: {
    type: Number,
    min: [1, 'Priority must be at least 1'],
    max: [10, 'Priority cannot exceed 10'],
    default: 5
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  link: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        if (!v) return true; // Allow empty links
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Link must be a valid URL starting with http:// or https://'
    }
  },
  imageUrl: {
    type: String,
    trim: true
  },
  author: {
    name: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    }
  },
  targetAudience: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced', 'all'],
    default: 'all'
  },
  estimatedReadTime: {
    type: Number, // in minutes
    min: [1, 'Estimated read time must be at least 1 minute'],
    max: [120, 'Estimated read time cannot exceed 120 minutes']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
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
  validFrom: {
    type: Date,
    default: Date.now
  },
  validUntil: {
    type: Date
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for engagement score
suggestionSchema.virtual('engagementScore').get(function() {
  const viewWeight = 0.3;
  const likeWeight = 0.7;
  return (this.views * viewWeight) + (this.likes * likeWeight);
});

// Virtual to check if suggestion is currently valid
suggestionSchema.virtual('isCurrentlyValid').get(function() {
  const now = new Date();
  const validFrom = this.validFrom || new Date(0);
  const validUntil = this.validUntil || new Date('2099-12-31');
  return now >= validFrom && now <= validUntil;
});

// Indexes for better query performance
suggestionSchema.index({ category: 1, isActive: 1 });
suggestionSchema.index({ priority: -1, createdAt: -1 });
suggestionSchema.index({ isFeatured: 1, isActive: 1 });
suggestionSchema.index({ tags: 1 });
suggestionSchema.index({ validFrom: 1, validUntil: 1 });

// Static method to get dashboard suggestions
suggestionSchema.statics.getDashboardSuggestions = function(limit = 10) {
  const now = new Date();
  return this.find({
    isActive: true,
    validFrom: { $lte: now },
    $or: [
      { validUntil: { $exists: false } },
      { validUntil: { $gte: now } }
    ]
  })
  .sort({ priority: -1, createdAt: -1 })
  .limit(limit)
  .select('-__v')
  .lean();
};

// Static method to get featured suggestions
suggestionSchema.statics.getFeaturedSuggestions = function(limit = 5) {
  const now = new Date();
  return this.find({
    isActive: true,
    isFeatured: true,
    validFrom: { $lte: now },
    $or: [
      { validUntil: { $exists: false } },
      { validUntil: { $gte: now } }
    ]
  })
  .sort({ priority: -1, engagementScore: -1 })
  .limit(limit)
  .select('-__v')
  .lean();
};

// Static method to get suggestions by category
suggestionSchema.statics.getSuggestionsByCategory = function(category, limit = 5) {
  const now = new Date();
  return this.find({
    isActive: true,
    category: category,
    validFrom: { $lte: now },
    $or: [
      { validUntil: { $exists: false } },
      { validUntil: { $gte: now } }
    ]
  })
  .sort({ priority: -1, createdAt: -1 })
  .limit(limit)
  .select('-__v')
  .lean();
};

// Instance method to increment views
suggestionSchema.methods.incrementViews = function() {
  this.views = (this.views || 0) + 1;
  return this.save();
};

// Instance method to increment likes
suggestionSchema.methods.incrementLikes = function() {
  this.likes = (this.likes || 0) + 1;
  return this.save();
};

module.exports = mongoose.model('Suggestion', suggestionSchema);