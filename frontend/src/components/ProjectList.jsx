import React from 'react';
import { ExternalLink, Github, Play, Calendar, Users, TrendingUp, Code, Database, Palette } from 'lucide-react';

const ProjectList = ({ projects, onProjectSelect, viewMode, searchQuery }) => {
  const getStatusColor = (status) => {
    const colors = {
      'completed': 'from-green-500 to-emerald-500',
      'in-progress': 'from-yellow-500 to-orange-500',
      'planning': 'from-purple-500 to-pink-500'
    };
    return colors[status] || 'from-gray-500 to-gray-600';
  };

  const getStatusText = (status) => {
    const texts = {
      'completed': 'Completed',
      'in-progress': 'In Progress',
      'planning': 'Planning'
    };
    return texts[status] || 'Unknown';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'AI': Code,
      'Data Science': Database,
      'Web Development': Palette
    };
    return icons[category] || Code;
  };

  const getCategoryColor = (category) => {
    const colors = {
      'AI': 'from-blue-500 to-cyan-500',
      'Data Science': 'from-purple-500 to-pink-500',
      'Web Development': 'from-green-500 to-emerald-500'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const highlightText = (text, query) => {
    if (!query) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <span key={index} className="bg-yellow-400/20 text-yellow-300 px-1 rounded">
          {part}
        </span>
      ) : part
    );
  };

  if (projects.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12 max-w-md mx-auto">
          <Code className="h-16 w-16 text-gray-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No Projects Found</h3>
          <p className="text-gray-400">
            {searchQuery 
              ? `No projects match your search for "${searchQuery}"`
              : "No projects match the selected filters."}
          </p>
        </div>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-6">
        {projects.map((project, index) => {
          const CategoryIcon = getCategoryIcon(project.category);
          return (
            <div 
              key={project.id}
              className={`group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all duration-500 cursor-pointer animate-fade-in-up delay-${(index + 1) * 100}`}
              onClick={() => onProjectSelect(project)}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                {/* Project Info */}
                <div className="flex-1 lg:pr-8">
                  {/* Header */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`bg-gradient-to-r ${getCategoryColor(project.category)} rounded-2xl p-3`}>
                      <CategoryIcon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                          {highlightText(project.title, searchQuery)}
                        </h3>
                        <div className={`bg-gradient-to-r ${getStatusColor(project.status)} rounded-full px-3 py-1`}>
                          <span className="text-xs font-semibold text-white">
                            {getStatusText(project.status)}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-400">{project.category}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {highlightText(project.description, searchQuery)}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 5).map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="bg-white/10 text-gray-300 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {highlightText(tech, searchQuery)}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="bg-white/10 text-gray-300 px-3 py-1 rounded-full text-sm font-medium">
                        +{project.technologies.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{project.timeline}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{project.team}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-3 mt-6 lg:mt-0">
                  {project.demo && (
                    <button className="group/btn p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-xl transition-all duration-300">
                      <Play className="h-5 w-5 text-blue-400 group-hover/btn:scale-110 transition-transform duration-300" />
                    </button>
                  )}
                  {project.github && (
                    <button className="group/btn p-2 bg-gray-500/20 hover:bg-gray-500/30 rounded-xl transition-all duration-300">
                      <Github className="h-5 w-5 text-gray-400 group-hover/btn:scale-110 transition-transform duration-300" />
                    </button>
                  )}
                  <button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white px-6 py-2 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                    <span>View Details</span>
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          );
        })}
      </div>
    );
  }

  // Grid View
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {projects.map((project, index) => {
        const CategoryIcon = getCategoryIcon(project.category);
        return (
          <div 
            key={project.id}
            className={`group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 cursor-pointer animate-fade-in-up delay-${(index + 1) * 100}`}
            onClick={() => onProjectSelect(project)}
          >
            {/* Project Image */}
            <div className="relative h-48 bg-gradient-to-r from-blue-600/20 to-purple-600/20 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              
              {/* Status Badge */}
              <div className={`absolute top-4 left-4 bg-gradient-to-r ${getStatusColor(project.status)} rounded-full px-3 py-1`}>
                <span className="text-xs font-semibold text-white">
                  {getStatusText(project.status)}
                </span>
              </div>

              {/* Category Badge */}
              <div className={`absolute top-4 right-4 bg-gradient-to-r ${getCategoryColor(project.category)} rounded-xl p-2`}>
                <CategoryIcon className="h-5 w-5 text-white" />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex items-center space-x-3">
                  {project.demo && (
                    <button className="group/btn bg-white/20 backdrop-blur-sm rounded-full p-3 hover:bg-white/30 transition-all duration-300">
                      <Play className="h-5 w-5 text-white group-hover/btn:scale-110 transition-transform duration-300" />
                    </button>
                  )}
                  {project.github && (
                    <button className="group/btn bg-white/20 backdrop-blur-sm rounded-full p-3 hover:bg-white/30 transition-all duration-300">
                      <Github className="h-5 w-5 text-white group-hover/btn:scale-110 transition-transform duration-300" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Project Content */}
            <div className="p-6">
              {/* Title and Category */}
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">
                  {highlightText(project.title, searchQuery)}
                </h3>
                <p className="text-gray-400 text-sm">{project.category}</p>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-4 leading-relaxed text-sm line-clamp-3">
                {highlightText(project.description, searchQuery)}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.slice(0, 3).map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="bg-white/10 text-gray-300 px-2 py-1 rounded-full text-xs font-medium"
                  >
                    {highlightText(tech, searchQuery)}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="bg-white/10 text-gray-300 px-2 py-1 rounded-full text-xs font-medium">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>

              {/* Meta Info */}
              <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>{project.timeline}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-3 w-3" />
                  <span>{project.team}</span>
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform group-hover:scale-105 flex items-center justify-center space-x-2">
                <span>View Project</span>
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>

            {/* Hover Effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        );
      })}
    </div>
  );
};

export default ProjectList;