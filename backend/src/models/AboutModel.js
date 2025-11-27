const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({
  personalInfo: {
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
      maxlength: [50, 'First name cannot exceed 50 characters']
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
      maxlength: [50, 'Last name cannot exceed 50 characters']
    },
    title: {
      type: String,
      required: [true, 'Professional title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        message: 'Please provide a valid email address'
      }
    },
    phone: {
      type: String,
      trim: true
    },
    location: {
      city: {
        type: String,
        trim: true
      },
      state: {
        type: String,
        trim: true
      },
      country: {
        type: String,
        trim: true
      },
      timezone: {
        type: String,
        trim: true
      }
    },
    dateOfBirth: {
      type: Date
    },
    languages: [{
      name: {
        type: String,
        required: true,
        trim: true
      },
      proficiency: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced', 'native'],
        default: 'intermediate'
      }
    }]
  },
  biography: {
    shortBio: {
      type: String,
      required: [true, 'Short biography is required'],
      trim: true,
      maxlength: [300, 'Short bio cannot exceed 300 characters']
    },
    fullBio: {
      type: String,
      required: [true, 'Full biography is required'],
      trim: true,
      maxlength: [2000, 'Full bio cannot exceed 2000 characters']
    },
    mission: {
      type: String,
      trim: true,
      maxlength: [500, 'Mission statement cannot exceed 500 characters']
    },
    vision: {
      type: String,
      trim: true,
      maxlength: [500, 'Vision statement cannot exceed 500 characters']
    },
    values: [{
      type: String,
      trim: true,
      maxlength: [100, 'Value cannot exceed 100 characters']
    }]
  },
  professional: {
    currentRole: {
      title: {
        type: String,
        trim: true
      },
      company: {
        type: String,
        trim: true
      },
      startDate: {
        type: Date
      },
      description: {
        type: String,
        trim: true,
        maxlength: [500, 'Role description cannot exceed 500 characters']
      }
    },
    yearsOfExperience: {
      type: Number,
      min: [0, 'Years of experience cannot be negative'],
      max: [50, 'Years of experience cannot exceed 50']
    },
    specializations: [{
      type: String,
      trim: true
    }],
    industries: [{
      type: String,
      trim: true
    }],
    workPreferences: {
      workType: {
        type: String,
        enum: ['remote', 'hybrid', 'onsite', 'flexible'],
        default: 'flexible'
      },
      availability: {
        type: String,
        enum: ['full-time', 'part-time', 'contract', 'freelance', 'consulting'],
        default: 'full-time'
      },
      hourlyRate: {
        min: {
          type: Number,
          min: [0, 'Minimum rate cannot be negative']
        },
        max: {
          type: Number,
          min: [0, 'Maximum rate cannot be negative']
        },
        currency: {
          type: String,
          default: 'USD',
          uppercase: true
        }
      }
    }
  },
  education: [{
    degree: {
      type: String,
      required: true,
      trim: true
    },
    field: {
      type: String,
      required: true,
      trim: true
    },
    institution: {
      type: String,
      required: true,
      trim: true
    },
    startDate: {
      type: Date
    },
    endDate: {
      type: Date
    },
    gpa: {
      type: Number,
      min: [0, 'GPA cannot be negative'],
      max: [4, 'GPA cannot exceed 4.0']
    },
    honors: [{
      type: String,
      trim: true
    }],
    isCompleted: {
      type: Boolean,
      default: true
    }
  }],
  experience: [{
    title: {
      type: String,
      required: true,
      trim: true
    },
    company: {
      type: String,
      required: true,
      trim: true
    },
    location: {
      type: String,
      trim: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date
    },
    isCurrent: {
      type: Boolean,
      default: false
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Experience description cannot exceed 1000 characters']
    },
    responsibilities: [{
      type: String,
      trim: true
    }],
    achievements: [{
      type: String,
      trim: true
    }],
    technologies: [{
      type: String,
      trim: true,
      lowercase: true
    }]
  }],
  achievements: [{
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Achievement description cannot exceed 500 characters']
    },
    date: {
      type: Date
    },
    category: {
      type: String,
      enum: ['award', 'certification', 'publication', 'speaking', 'project', 'volunteer', 'other'],
      default: 'other'
    },
    organization: {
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
        message: 'URL must be a valid URL'
      }
    }
  }],
  interests: {
    hobbies: [{
      type: String,
      trim: true
    }],
    sports: [{
      type: String,
      trim: true
    }],
    books: [{
      title: {
        type: String,
        trim: true
      },
      author: {
        type: String,
        trim: true
      },
      genre: {
        type: String,
        trim: true
      }
    }],
    music: [{
      genre: {
        type: String,
        trim: true
      },
      artists: [{
        type: String,
        trim: true
      }]
    }],
    travel: [{
      destination: {
        type: String,
        trim: true
      },
      year: {
        type: Number
      },
      experience: {
        type: String,
        trim: true
      }
    }]
  },
  socialLinks: {
    linkedin: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'LinkedIn URL must be a valid URL'
      }
    },
    github: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'GitHub URL must be a valid URL'
      }
    },
    twitter: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Twitter URL must be a valid URL'
      }
    },
    website: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Website URL must be a valid URL'
      }
    },
    portfolio: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Portfolio URL must be a valid URL'
      }
    }
  },
  photos: {
    profilePhoto: {
      url: {
        type: String,
        trim: true
      },
      alt: {
        type: String,
        trim: true
      }
    },
    gallery: [{
      url: {
        type: String,
        required: true,
        trim: true
      },
      caption: {
        type: String,
        trim: true
      },
      alt: {
        type: String,
        trim: true
      }
    }]
  },
  testimonials: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    title: {
      type: String,
      trim: true
    },
    company: {
      type: String,
      trim: true
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: [1000, 'Testimonial message cannot exceed 1000 characters']
    },
    rating: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    date: {
      type: Date,
      default: Date.now
    },
    isApproved: {
      type: Boolean,
      default: false
    },
    photo: {
      type: String,
      trim: true
    }
  }],
  settings: {
    isPublic: {
      type: Boolean,
      default: true
    },
    showEmail: {
      type: Boolean,
      default: false
    },
    showPhone: {
      type: Boolean,
      default: false
    },
    showAge: {
      type: Boolean,
      default: false
    },
    theme: {
      primaryColor: {
        type: String,
        default: '#3B82F6'
      },
      secondaryColor: {
        type: String,
        default: '#10B981'
      }
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for full name
aboutSchema.virtual('fullName').get(function() {
  return `${this.personalInfo.firstName} ${this.personalInfo.lastName}`;
});

// Virtual for age calculation
aboutSchema.virtual('age').get(function() {
  if (!this.personalInfo.dateOfBirth) return null;
  const today = new Date();
  const birthDate = new Date(this.personalInfo.dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
});

// Virtual for current experience duration
aboutSchema.virtual('currentExperienceDuration').get(function() {
  if (!this.professional.currentRole || !this.professional.currentRole.startDate) return null;
  const startDate = new Date(this.professional.currentRole.startDate);
  const now = new Date();
  const diffTime = Math.abs(now - startDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const years = Math.floor(diffDays / 365);
  const months = Math.floor((diffDays % 365) / 30);
  return `${years} years, ${months} months`;
});

// Virtual for approved testimonials
aboutSchema.virtual('approvedTestimonials').get(function() {
  return this.testimonials ? this.testimonials.filter(testimonial => testimonial.isApproved) : [];
});

// Virtual for average testimonial rating
aboutSchema.virtual('averageRating').get(function() {
  const approved = this.approvedTestimonials;
  if (!approved || approved.length === 0) return 0;
  const sum = approved.reduce((total, testimonial) => total + (testimonial.rating || 0), 0);
  return Math.round((sum / approved.length) * 10) / 10;
});

// Index for better performance
aboutSchema.index({ 'settings.isPublic': 1 });
aboutSchema.index({ 'personalInfo.email': 1 });

// Static method to get public about information
aboutSchema.statics.getPublicInfo = function() {
  return this.findOne({ 'settings.isPublic': true })
    .select('-__v')
    .lean();
};

// Instance method to get sanitized public data
aboutSchema.methods.getPublicData = function() {
  const data = this.toObject();
  
  // Remove sensitive information based on settings
  if (!this.settings.showEmail) {
    delete data.personalInfo.email;
  }
  
  if (!this.settings.showPhone) {
    delete data.personalInfo.phone;
  }
  
  if (!this.settings.showAge) {
    delete data.personalInfo.dateOfBirth;
  }
  
  // Only return approved testimonials
  data.testimonials = this.approvedTestimonials;
  
  return data;
};

// Instance method to add testimonial
aboutSchema.methods.addTestimonial = function(testimonialData) {
  this.testimonials.push({
    ...testimonialData,
    isApproved: false,
    date: new Date()
  });
  return this.save();
};

module.exports = mongoose.model('About', aboutSchema);