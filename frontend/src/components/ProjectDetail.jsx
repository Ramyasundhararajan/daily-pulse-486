import React, { useState } from 'react';
import { X, ExternalLink, Github, Play, Calendar, Users, Target, BookOpen, TrendingUp, ChevronLeft, ChevronRight, Star, Award, Clock, Code } from 'lucide-react';

const ProjectDetail = ({ project, onClose, allProjects, onProjectChange }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [imageLoaded, setImageLoaded] = useState(false);

  const currentIndex = allProjects.findIndex(p => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  const getStatusColor = (status) => {
    const colors = {
      'completed': 'from-green-500 to-emerald-500',
      'in-progress': 'from-yellow-500 to-orange-500',
      'planning': 'from-purple-500 to-pink-500'
    };
    return colors[status] || 'from-gray-500 to-gray-600';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'AI': 'from-blue-500 to-cyan-500',
      'Data Science': 'from-purple-500 to-pink-500',
      'Web Development': 'from-green-500 to-emerald-500'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'features', label: 'Features', icon: Star },
    { id: 'challenges', label: 'Challenges', icon: Target },
    { id: 'metrics', label: 'Metrics', icon: TrendingUp }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-3">Project Description</h3>
              <p className="text-gray-300 leading-relaxed">{project.description}</p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-white mb-3">Technologies Used</h3>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech, index) => (
                  <span 
                    key={index}
                    className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 text-blue-300 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-3">Timeline</h3>
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-3">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Development Duration</p>
                    <p className="text-white font-semibold">{project.timeline}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-white mb-3">Team</h3>
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-3">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Team Composition</p>
                    <p className="text-white font-semibold">{project.team}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-white mb-3">Key Learnings</h3>
              <p className="text-gray-300 leading-relaxed">{project.learnings}</p>
            </div>
          </div>
        );
        
      case 'features':
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-4">Key Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.features.map((feature, index) => (
                <div 
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex items-center space-x-3">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-2">
                      <Star className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-white font-medium">{feature}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        
      case 'challenges':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Technical Challenges</h3>
              <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-400/20 rounded-2xl p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl p-3 flex-shrink-0">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Main Challenge</h4>
                    <p className="text-gray-300 leading-relaxed">{project.challenges}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'metrics':
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-4">Project Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(project.metrics).map(([key, value], index) => {
                const gradients = [
                  'from-blue-500 to-cyan-500',
                  'from-purple-500 to-pink-500',
                  'from-green-500 to-emerald-500'
                ];
                return (
                  <div 
                    key={key}
                    className={`bg-gradient-to-r ${gradients[index % 3]}/20 border border-white/20 rounded-2xl p-6 text-center`}
                  >
                    <div className={`bg-gradient-to-r ${gradients[index % 3]} rounded-xl p-3 w-fit mx-auto mb-4`}>
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-2">{value}</h4>
                    <p className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm">
      <div className="min-h-screen p-4 flex items-start justify-center pt-8">
        <div className="bg-gradient-to-br from-gray-900/95 via-blue-900/90 to-purple-900/95 backdrop-blur-xl border border-white/20 rounded-3xl max-w-6xl w-full overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="relative">
            {/* Navigation */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <div className="flex items-center space-x-2">
                {prevProject && (
                  <button 
                    onClick={() => onProjectChange(prevProject)}
                    className="bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full p-2 transition-all duration-300"
                  >
                    <ChevronLeft className="h-5 w-5 text-white" />
                  </button>
                )}
                {nextProject && (
                  <button 
                    onClick={() => onProjectChange(nextProject)}
                    className="bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full p-2 transition-all duration-300"
                  >
                    <ChevronRight className="h-5 w-5 text-white" />
                  </button>
                )}
              </div>
              
              <button 
                onClick={onClose}
                className="bg-red-500/20 hover:bg-red-500/30 backdrop-blur-sm rounded-full p-2 transition-all duration-300 group"
              >
                <X className="h-5 w-5 text-red-400 group-hover:text-red-300" />
              </button>
            </div>

            {/* Hero Image */}
            <div className="relative h-64 md:h-80 bg-gradient-to-r from-blue-600/20 to-purple-600/20 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title}
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={(e) => {
                  e.target.style.display = 'none';
                  setImageLoaded(true);
                }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
              
              {/* Project Title */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`bg-gradient-to-r ${getCategoryColor(project.category)} rounded-full px-4 py-2`}>
                    <span className="text-sm font-semibold text-white">{project.category}</span>
                  </div>
                  <div className={`bg-gradient-to-r ${getStatusColor(project.status)} rounded-full px-4 py-2`}>
                    <span className="text-sm font-semibold text-white">
                      {project.status === 'completed' ? 'Completed' : 
                       project.status === 'in-progress' ? 'In Progress' : 'Planning'}
                    </span>
                  </div>
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-white mb-2">{project.title}</h1>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              {project.demo && (
                <a 
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
                >
                  <Play className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>Live Demo</span>
                </a>
              )}
              {project.github && (
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
                >
                  <Github className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>Source Code</span>
                </a>
              )}
              <button className="group bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2">
                <ExternalLink className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <span>Share Project</span>
              </button>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-t-xl font-medium transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-blue-500/20 text-blue-300 border-b-2 border-blue-500'
                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="animate-fade-in-up">
              {renderTabContent()}
            </div>
          </div>

          {/* Related Projects */}
          <div className="border-t border-white/10 p-6 md:p-8">
            <h3 className="text-xl font-bold text-white mb-6">Related Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allProjects
                .filter(p => p.id !== project.id && p.category === project.category)
                .slice(0, 3)
                .map((relatedProject) => (
                  <div 
                    key={relatedProject.id}
                    onClick={() => onProjectChange(relatedProject)}
                    className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 cursor-pointer transition-all duration-300 transform hover:scale-105"
                  >
                    <h4 className="text-white font-semibold mb-2 group-hover:text-blue-300 transition-colors duration-300">
                      {relatedProject.title}
                    </h4>
                    <p className="text-gray-400 text-sm line-clamp-2">{relatedProject.description}</p>
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;