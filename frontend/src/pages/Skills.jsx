import React, { useState, useEffect } from 'react';
import SkillChart from '../components/SkillChart';
import SkillOverview from '../components/SkillOverview';
import SkillInteractivity from '../components/SkillInteractivity';
import { Code, Brain, Palette, Sparkles, TrendingUp, Award } from 'lucide-react';

const Skills = () => {
  const [skillsData, setSkillsData] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    fetchSkillsData();
  }, []);

  const fetchSkillsData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // TODO: Connect to the backend API when ready
      // const response = await fetch('http://localhost:8000/api/skills');
      // if (!response.ok) {
      //   throw new Error('Failed to fetch skills data');
      // }
      // const data = await response.json();
      // setSkillsData(data);
      
      // Using mock data for now
      const mockData = {
        overview: {
          totalSkills: 24,
          categories: 3,
          expertLevel: 8,
          yearsExperience: 5
        },
        categories: [
          {
            id: 'ai',
            name: 'Artificial Intelligence',
            description: 'Machine learning, deep learning, and AI model development',
            icon: 'brain',
            color: 'from-purple-500 to-pink-500',
            totalSkills: 8,
            averageLevel: 85,
            skills: [
              { name: 'Python', level: 95, yearsExp: 4, projects: 15, category: 'Programming' },
              { name: 'TensorFlow', level: 88, yearsExp: 3, projects: 8, category: 'Framework' },
              { name: 'PyTorch', level: 85, yearsExp: 2, projects: 6, category: 'Framework' },
              { name: 'Scikit-learn', level: 92, yearsExp: 3, projects: 12, category: 'Library' },
              { name: 'OpenCV', level: 80, yearsExp: 2, projects: 7, category: 'Library' },
              { name: 'Pandas', level: 94, yearsExp: 4, projects: 20, category: 'Library' },
              { name: 'NumPy', level: 90, yearsExp: 4, projects: 18, category: 'Library' },
              { name: 'Jupyter', level: 87, yearsExp: 3, projects: 25, category: 'Tool' }
            ]
          },
          {
            id: 'data-science',
            name: 'Data Science',
            description: 'Data analysis, visualization, and statistical modeling',
            icon: 'trending-up',
            color: 'from-blue-500 to-cyan-500',
            totalSkills: 8,
            averageLevel: 88,
            skills: [
              { name: 'SQL', level: 93, yearsExp: 5, projects: 22, category: 'Database' },
              { name: 'R', level: 82, yearsExp: 2, projects: 8, category: 'Programming' },
              { name: 'Tableau', level: 85, yearsExp: 2, projects: 10, category: 'Visualization' },
              { name: 'Power BI', level: 80, yearsExp: 1, projects: 6, category: 'Visualization' },
              { name: 'Apache Spark', level: 78, yearsExp: 1, projects: 4, category: 'Big Data' },
              { name: 'MongoDB', level: 88, yearsExp: 3, projects: 14, category: 'Database' },
              { name: 'Statistics', level: 90, yearsExp: 4, projects: 16, category: 'Mathematics' },
              { name: 'Excel', level: 95, yearsExp: 5, projects: 30, category: 'Tool' }
            ]
          },
          {
            id: 'web-development',
            name: 'Web Development',
            description: 'Full-stack development with modern frameworks and technologies',
            icon: 'code',
            color: 'from-green-500 to-emerald-500',
            totalSkills: 8,
            averageLevel: 91,
            skills: [
              { name: 'JavaScript', level: 95, yearsExp: 4, projects: 25, category: 'Programming' },
              { name: 'React', level: 92, yearsExp: 3, projects: 18, category: 'Framework' },
              { name: 'Node.js', level: 88, yearsExp: 3, projects: 15, category: 'Runtime' },
              { name: 'TypeScript', level: 85, yearsExp: 2, projects: 12, category: 'Programming' },
              { name: 'HTML/CSS', level: 96, yearsExp: 5, projects: 30, category: 'Markup' },
              { name: 'Tailwind CSS', level: 90, yearsExp: 2, projects: 20, category: 'Framework' },
              { name: 'Git', level: 93, yearsExp: 4, projects: 35, category: 'Version Control' },
              { name: 'Docker', level: 80, yearsExp: 2, projects: 10, category: 'DevOps' }
            ]
          }
        ],
        certifications: [
          {
            name: 'AWS Certified Solutions Architect',
            issuer: 'Amazon Web Services',
            date: '2023',
            verified: true
          },
          {
            name: 'Google Cloud Professional ML Engineer',
            issuer: 'Google Cloud',
            date: '2023',
            verified: true
          },
          {
            name: 'Microsoft Azure AI Fundamentals',
            issuer: 'Microsoft',
            date: '2022',
            verified: true
          }
        ],
        achievements: [
          {
            title: 'Top 1% on Kaggle',
            description: 'Achieved Kaggle Expert status with multiple competition wins',
            year: '2023'
          },
          {
            title: 'Open Source Contributor',
            description: '50+ contributions to popular ML libraries',
            year: '2023'
          },
          {
            title: 'Tech Conference Speaker',
            description: 'Presented at 3 major tech conferences on AI/ML',
            year: '2023'
          }
        ]
      };
      
      setTimeout(() => {
        setSkillsData(mockData);
        setLoading(false);
        setTimeout(() => setAnimationComplete(true), 500);
      }, 1500);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const getCategoryIcon = (iconName) => {
    const icons = {
      'brain': Brain,
      'trending-up': TrendingUp,
      'code': Code
    };
    return icons[iconName] || Code;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="flex flex-col items-center space-y-6">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-purple-400 border-t-transparent"></div>
              <div className="absolute inset-0 rounded-full bg-purple-400/20 blur-xl animate-pulse"></div>
            </div>
            <div className="text-center">
              <p className="text-white text-xl font-semibold mb-2">Loading Skills Portfolio</p>
              <p className="text-gray-400">Analyzing expertise and capabilities...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-2xl p-8 max-w-md mx-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="h-8 w-8 text-red-400" />
            </div>
            <p className="text-red-300 text-lg font-semibold mb-2">Skills Data Unavailable</p>
            <p className="text-red-400 mb-6">{error}</p>
            <button 
              onClick={fetchSkillsData}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors duration-300"
            >
              Retry Loading
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
      <div className="relative z-10">
        {/* Header */}
        <header className="px-6 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-full px-4 py-2 mb-6 animate-fade-in-up">
                <Sparkles className="h-4 w-4 text-purple-400 animate-pulse" />
                <span className="text-sm font-medium text-purple-300">Technical Expertise</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-black mb-6 animate-fade-in-up delay-100">
                <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                  My Skills
                </span>
              </h1>
              
              <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8 animate-fade-in-up delay-200">
                A comprehensive overview of my technical skills across AI, data science, and web development. 
                Built through years of hands-on experience and continuous learning.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in-up delay-300">
                <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-6">
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    {skillsData?.overview?.totalSkills || 0}
                  </div>
                  <p className="text-gray-400 font-medium text-sm">Total Skills</p>
                </div>
                <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-blue-400/30 rounded-2xl p-6">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    {skillsData?.overview?.categories || 0}
                  </div>
                  <p className="text-gray-400 font-medium text-sm">Categories</p>
                </div>
                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm border border-green-400/30 rounded-2xl p-6">
                  <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                    {skillsData?.overview?.expertLevel || 0}
                  </div>
                  <p className="text-gray-400 font-medium text-sm">Expert Level</p>
                </div>
                <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-2xl p-6">
                  <div className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">
                    {skillsData?.overview?.yearsExperience || 0}+
                  </div>
                  <p className="text-gray-400 font-medium text-sm">Years Exp</p>
                </div>
              </div>
            </div>

            {/* Category Navigation */}
            <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up delay-400">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === 'all'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                }`}
              >
                <Award className="h-5 w-5" />
                <span>All Skills</span>
              </button>
              {skillsData?.categories?.map((category) => {
                const IconComponent = getCategoryIcon(category.icon);
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                      selectedCategory === category.id
                        ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                        : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-6 pb-12">
          <div className="max-w-7xl mx-auto space-y-16">
            {/* Skills Overview */}
            <div className={`animate-fade-in-up ${animationComplete ? 'delay-500' : ''}`}>
              <SkillOverview 
                skillsData={skillsData}
                selectedCategory={selectedCategory}
              />
            </div>

            {/* Skills Chart */}
            <div className={`animate-fade-in-up ${animationComplete ? 'delay-600' : ''}`}>
              <SkillChart 
                skillsData={skillsData}
                selectedCategory={selectedCategory}
              />
            </div>

            {/* Interactive Skills */}
            <div className={`animate-fade-in-up ${animationComplete ? 'delay-700' : ''}`}>
              <SkillInteractivity 
                skillsData={skillsData}
                selectedCategory={selectedCategory}
              />
            </div>

            {/* Certifications & Achievements */}
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in-up ${animationComplete ? 'delay-800' : ''}`}>
              {/* Certifications */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-3">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Certifications</h2>
                </div>
                <div className="space-y-4">
                  {skillsData?.certifications?.map((cert, index) => (
                    <div 
                      key={index}
                      className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-semibold">{cert.name}</h3>
                        {cert.verified && (
                          <div className="bg-green-500/20 border border-green-400/30 rounded-full px-2 py-1">
                            <span className="text-green-300 text-xs font-medium">Verified</span>
                          </div>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mb-1">{cert.issuer}</p>
                      <p className="text-gray-500 text-xs">{cert.date}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-3">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Achievements</h2>
                </div>
                <div className="space-y-4">
                  {skillsData?.achievements?.map((achievement, index) => (
                    <div 
                      key={index}
                      className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-semibold">{achievement.title}</h3>
                        <span className="text-purple-400 text-sm font-medium">{achievement.year}</span>
                      </div>
                      <p className="text-gray-400 text-sm">{achievement.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
    </div>
  );
};

export default Skills;