const About = require('../models/AboutModel');

// @desc    Get about me information
// @route   GET /api/about
// @access  Public
const getAboutInfo = async (req, res, next) => {
  try {
    // Try to get about information from database
    let aboutData = await About.getPublicInfo();
    
    // If no about data exists, create default data
    if (!aboutData) {
      const defaultAboutData = {
        personalInfo: {
          firstName: 'John',
          lastName: 'Doe',
          title: 'Full Stack Developer',
          email: 'john.doe@example.com',
          phone: '+1 (555) 123-4567',
          location: {
            city: 'San Francisco',
            state: 'California',
            country: 'United States',
            timezone: 'PST'
          },
          languages: [
            { name: 'English', proficiency: 'native' },
            { name: 'Spanish', proficiency: 'intermediate' },
            { name: 'French', proficiency: 'beginner' }
          ]
        },
        biography: {
          shortBio: 'Passionate full-stack developer with 5+ years of experience building scalable web applications and leading development teams.',
          fullBio: 'I am a dedicated full-stack developer with over 5 years of experience in creating robust, scalable web applications. My journey in technology started with a Computer Science degree, and since then, I have been continuously learning and adapting to new technologies. I specialize in modern JavaScript frameworks, cloud technologies, and agile development methodologies. I believe in writing clean, maintainable code and creating user-centric solutions that make a real impact.',
          mission: 'To create innovative digital solutions that solve real-world problems and improve people\'s lives through technology.',
          vision: 'To become a leading voice in the tech community, mentoring others and contributing to open-source projects that benefit the global developer community.',
          values: ['Innovation', 'Collaboration', 'Continuous Learning', 'Quality', 'User-Centric Design']
        },
        professional: {
          currentRole: {
            title: 'Senior Full Stack Developer',
            company: 'Tech Innovations Inc.',
            startDate: new Date('2022-03-01'),
            description: 'Leading development of enterprise web applications using React, Node.js, and cloud technologies.'
          },
          yearsOfExperience: 5,
          specializations: [
            'Full Stack Development',
            'Web Applications',
            'API Design',
            'Cloud Architecture',
            'Team Leadership'
          ],
          industries: [
            'Technology',
            'E-commerce',
            'Healthcare',
            'Financial Services'
          ],
          workPreferences: {
            workType: 'hybrid',
            availability: 'full-time',
            hourlyRate: {
              min: 75,
              max: 125,
              currency: 'USD'
            }
          }
        },
        education: [
          {
            degree: 'Bachelor of Science',
            field: 'Computer Science',
            institution: 'University of California, Berkeley',
            startDate: new Date('2015-09-01'),
            endDate: new Date('2019-05-15'),
            gpa: 3.8,
            honors: ['Magna Cum Laude', 'Dean\'s List'],
            isCompleted: true
          }
        ],
        experience: [
          {
            title: 'Senior Full Stack Developer',
            company: 'Tech Innovations Inc.',
            location: 'San Francisco, CA',
            startDate: new Date('2022-03-01'),
            isCurrent: true,
            description: 'Leading development of enterprise web applications and mentoring junior developers.',
            responsibilities: [
              'Architect and develop scalable web applications using React and Node.js',
              'Lead code reviews and maintain high code quality standards',
              'Mentor junior developers and conduct technical interviews',
              'Collaborate with product and design teams to deliver user-centric solutions'
            ],
            achievements: [
              'Reduced application load time by 40% through performance optimization',
              'Led migration to microservices architecture serving 100K+ users',
              'Implemented CI/CD pipeline reducing deployment time by 60%'
            ],
            technologies: ['javascript', 'react', 'nodejs', 'mongodb', 'aws', 'docker']
          },
          {
            title: 'Full Stack Developer',
            company: 'StartupXYZ',
            location: 'San Francisco, CA',
            startDate: new Date('2020-01-15'),
            endDate: new Date('2022-02-28'),
            isCurrent: false,
            description: 'Developed and maintained web applications in a fast-paced startup environment.',
            responsibilities: [
              'Built responsive web applications using React and Express.js',
              'Designed and implemented RESTful APIs',
              'Managed database design and optimization',
              'Participated in agile development processes'
            ],
            achievements: [
              'Delivered 15+ features that increased user engagement by 25%',
              'Optimized database queries reducing response time by 50%',
              'Implemented real-time features using WebSocket technology'
            ],
            technologies: ['javascript', 'react', 'express', 'postgresql', 'redis']
          }
        ],
        achievements: [
          {
            title: 'AWS Certified Solutions Architect',
            description: 'Achieved AWS Solutions Architect Associate certification demonstrating expertise in cloud architecture.',
            date: new Date('2023-08-15'),
            category: 'certification',
            organization: 'Amazon Web Services'
          },
          {
            title: 'Tech Conference Speaker',
            description: 'Presented "Modern Web Development Best Practices" at Web Dev Summit 2023.',
            date: new Date('2023-06-10'),
            category: 'speaking',
            organization: 'Web Dev Summit'
          },
          {
            title: 'Open Source Contributor',
            description: 'Active contributor to popular open-source projects with 500+ GitHub contributions.',
            date: new Date('2023-12-01'),
            category: 'project',
            organization: 'GitHub Community'
          }
        ],
        interests: {
          hobbies: ['Photography', 'Hiking', 'Cooking', 'Reading'],
          sports: ['Basketball', 'Swimming', 'Cycling'],
          books: [
            {
              title: 'Clean Code',
              author: 'Robert C. Martin',
              genre: 'Programming'
            },
            {
              title: 'The Pragmatic Programmer',
              author: 'Andy Hunt',
              genre: 'Software Development'
            }
          ],
          music: [
            {
              genre: 'Jazz',
              artists: ['Miles Davis', 'John Coltrane']
            },
            {
              genre: 'Electronic',
              artists: ['Daft Punk', 'Deadmau5']
            }
          ],
          travel: [
            {
              destination: 'Japan',
              year: 2023,
              experience: 'Explored Tokyo and Kyoto, experienced amazing culture and technology.'
            },
            {
              destination: 'Iceland',
              year: 2022,
              experience: 'Witnessed Northern Lights and explored beautiful landscapes.'
            }
          ]
        },
        socialLinks: {
          linkedin: 'https://linkedin.com/in/johndoe',
          github: 'https://github.com/johndoe',
          twitter: 'https://twitter.com/johndoe',
          website: 'https://johndoe.dev',
          portfolio: 'https://portfolio.johndoe.dev'
        },
        photos: {
          profilePhoto: {
            url: '/images/profile.jpg',
            alt: 'John Doe - Full Stack Developer'
          },
          gallery: [
            {
              url: '/images/gallery/conference.jpg',
              caption: 'Speaking at Web Dev Summit 2023',
              alt: 'John presenting at conference'
            },
            {
              url: '/images/gallery/team.jpg',
              caption: 'With my amazing development team',
              alt: 'Team photo'
            }
          ]
        },
        testimonials: [
          {
            name: 'Sarah Johnson',
            title: 'Product Manager',
            company: 'Tech Innovations Inc.',
            message: 'John is an exceptional developer who consistently delivers high-quality code and innovative solutions. His leadership skills and technical expertise make him invaluable to any team.',
            rating: 5,
            date: new Date('2023-11-15'),
            isApproved: true
          },
          {
            name: 'Mike Chen',
            title: 'CTO',
            company: 'StartupXYZ',
            message: 'Working with John was a pleasure. He brought fresh perspectives to our development process and helped us scale our application to handle thousands of users.',
            rating: 5,
            date: new Date('2023-10-22'),
            isApproved: true
          }
        ],
        settings: {
          isPublic: true,
          showEmail: true,
          showPhone: false,
          showAge: false,
          theme: {
            primaryColor: '#3B82F6',
            secondaryColor: '#10B981'
          }
        }
      };
      
      aboutData = defaultAboutData;
    }
    
    // Calculate additional statistics
    const stats = {
      totalExperience: aboutData.professional?.yearsOfExperience || 0,
      totalProjects: aboutData.experience?.reduce((sum, exp) => sum + (exp.achievements?.length || 0), 0) || 0,
      totalAchievements: aboutData.achievements?.length || 0,
      averageRating: aboutData.testimonials?.length > 0 ? 
        Math.round((aboutData.testimonials.reduce((sum, t) => sum + (t.rating || 0), 0) / aboutData.testimonials.length) * 10) / 10 : 0,
      totalTestimonials: aboutData.testimonials?.filter(t => t.isApproved !== false).length || 0,
      languagesSpoken: aboutData.personalInfo?.languages?.length || 0,
      educationCount: aboutData.education?.length || 0,
      specializationsCount: aboutData.professional?.specializations?.length || 0
    };
    
    // Prepare response data
    const responseData = {
      ...aboutData,
      stats,
      lastUpdated: aboutData.updatedAt || new Date()
    };
    
    res.status(200).json({
      success: true,
      data: responseData,
      message: 'About information retrieved successfully'
    });
    
  } catch (error) {
    console.error('Error fetching about information:', error);
    next(error);
  }
};

// @desc    Submit testimonial
// @route   POST /api/about/testimonial
// @access  Public
const submitTestimonial = async (req, res, next) => {
  try {
    const {
      name,
      title,
      company,
      message,
      rating,
      email
    } = req.body;
    
    // Validate required fields
    if (!name || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name and message are required fields'
      });
    }
    
    if (rating && (rating < 1 || rating > 5)) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }
    
    // Find existing about document or create new one
    let aboutDoc = await About.findOne({ 'settings.isPublic': true });
    
    if (!aboutDoc) {
      return res.status(404).json({
        success: false,
        message: 'About information not found'
      });
    }
    
    // Add testimonial (will be pending approval)
    const testimonialData = {
      name: name.trim(),
      title: title ? title.trim() : '',
      company: company ? company.trim() : '',
      message: message.trim(),
      rating: rating || 5,
      isApproved: false // Requires manual approval
    };
    
    await aboutDoc.addTestimonial(testimonialData);
    
    res.status(201).json({
      success: true,
      message: 'Testimonial submitted successfully. It will be reviewed before being published.'
    });
    
  } catch (error) {
    console.error('Error submitting testimonial:', error);
    next(error);
  }
};

// @desc    Get contact information
// @route   GET /api/about/contact
// @access  Public
const getContactInfo = async (req, res, next) => {
  try {
    const aboutData = await About.findOne({ 'settings.isPublic': true })
      .select('personalInfo.email personalInfo.phone personalInfo.location socialLinks settings')
      .lean();
    
    if (!aboutData) {
      // Return default contact info
      const defaultContact = {
        email: 'john.doe@example.com',
        location: {
          city: 'San Francisco',
          state: 'California',
          country: 'United States',
          timezone: 'PST'
        },
        socialLinks: {
          linkedin: 'https://linkedin.com/in/johndoe',
          github: 'https://github.com/johndoe',
          twitter: 'https://twitter.com/johndoe',
          website: 'https://johndoe.dev'
        },
        availability: {
          status: 'Available for opportunities',
          responseTime: 'Usually responds within 24 hours',
          preferredContact: 'email'
        }
      };
      
      return res.status(200).json({
        success: true,
        data: defaultContact,
        message: 'Contact information retrieved successfully'
      });
    }
    
    // Prepare contact data based on privacy settings
    const contactData = {
      location: aboutData.personalInfo.location,
      socialLinks: aboutData.socialLinks,
      availability: {
        status: 'Available for opportunities',
        responseTime: 'Usually responds within 24 hours',
        preferredContact: 'email'
      }
    };
    
    if (aboutData.settings.showEmail) {
      contactData.email = aboutData.personalInfo.email;
    }
    
    if (aboutData.settings.showPhone) {
      contactData.phone = aboutData.personalInfo.phone;
    }
    
    res.status(200).json({
      success: true,
      data: contactData,
      message: 'Contact information retrieved successfully'
    });
    
  } catch (error) {
    console.error('Error fetching contact information:', error);
    next(error);
  }
};

module.exports = {
  getAboutInfo,
  submitTestimonial,
  getContactInfo
};