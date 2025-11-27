const mongoose = require('mongoose');

const homeSchema = new mongoose.Schema({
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
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  featuredContent: [{
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    imageUrl: {
      type: String,
      trim: true
    },
    link: {
      type: String,
      trim: true
    }
  }],
  announcements: [{
    message: {
      type: String,
      required: true,
      trim: true
    },
    type: {
      type: String,
      enum: ['info', 'warning', 'success', 'error'],
      default: 'info'
    },
    isActive: {
      type: Boolean,
      default: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  statistics: {
    totalUsers: {
      type: Number,
      default: 0
    },
    totalContent: {
      type: Number,
      default: 0
    },
    monthlyActive: {
      type: Number,
      default: 0
    }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for active announcements
homeSchema.virtual('activeAnnouncements').get(function() {
  return this.announcements.filter(announcement => announcement.isActive);
});

// Index for better query performance
homeSchema.index({ isActive: 1 });
homeSchema.index({ 'announcements.isActive': 1 });

// Static method to get home data
homeSchema.statics.getHomeData = function() {
  return this.findOne({ isActive: true })
    .select('-__v')
    .lean();
};

// Instance method to add announcement
homeSchema.methods.addAnnouncement = function(message, type = 'info') {
  this.announcements.push({
    message,
    type,
    isActive: true
  });
  return this.save();
};

module.exports = mongoose.model('Home', homeSchema);