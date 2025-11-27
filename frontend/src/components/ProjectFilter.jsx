import React, { useState } from 'react';
import { Filter, ChevronDown, X } from 'lucide-react';

const ProjectFilter = ({ projects, onFilterChange }) => {
  const [filters, setFilters] = useState({
    category: 'All',
    status: 'All',
    technology: 'All'
  });
  const [isOpen, setIsOpen] = useState(false);

  // Extract unique values for filter options
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const statuses = ['All', ...new Set(projects.map(p => p.status))];
  const technologies = ['All', ...new Set(projects.flatMap(p => p.technologies))].sort();

  const handleFilterChange = (filterType, value) => {
    const newFilters = {
      ...filters,
      [filterType]: value
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      category: 'All',
      status: 'All',
      technology: 'All'
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const hasActiveFilters = Object.values(filters).some(filter => filter !== 'All');
  const activeFilterCount = Object.values(filters).filter(filter => filter !== 'All').length;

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

  return (
    <div className="relative">
      {/* Filter Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white transition-all duration-300"
      >
        <Filter className="h-5 w-5" />
        <span className="font-medium">Filters</span>
        {activeFilterCount > 0 && (
          <span className="bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            {activeFilterCount}
          </span>
        )}
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${
          isOpen ? 'rotate-180' : ''
        }`} />
      </button>

      {/* Filter Panel */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-gray-900/95 backdrop-blur-xl border border-white/20 rounded-2xl p-6 min-w-80 z-50 animate-fade-in-up">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Filter Projects</h3>
            <div className="flex items-center space-x-2">
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-red-400 hover:text-red-300 text-sm font-medium flex items-center space-x-1 transition-colors duration-300"
                >
                  <X className="h-4 w-4" />
                  <span>Clear All</span>
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-300 mb-3">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleFilterChange('category', category)}
                  className={`px-3 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${
                    filters.category === category
                      ? category === 'All'
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                        : `bg-gradient-to-r ${getCategoryColor(category)} text-white shadow-lg`
                      : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-300 mb-3">Status</label>
            <div className="flex flex-wrap gap-2">
              {statuses.map((status) => {
                const displayStatus = status === 'completed' ? 'Completed' : 
                                   status === 'in-progress' ? 'In Progress' : 
                                   status === 'planning' ? 'Planning' : status;
                return (
                  <button
                    key={status}
                    onClick={() => handleFilterChange('status', status)}
                    className={`px-3 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${
                      filters.status === status
                        ? status === 'All'
                          ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                          : `bg-gradient-to-r ${getStatusColor(status)} text-white shadow-lg`
                        : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {displayStatus}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technology Filter */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-300 mb-3">Technology</label>
            <div className="max-h-40 overflow-y-auto custom-scrollbar">
              <div className="flex flex-wrap gap-2">
                {technologies.slice(0, 15).map((tech) => (
                  <button
                    key={tech}
                    onClick={() => handleFilterChange('technology', tech)}
                    className={`px-3 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${
                      filters.technology === tech
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {tech}
                  </button>
                ))}
                {technologies.length > 15 && (
                  <button className="px-3 py-2 rounded-xl bg-white/10 text-gray-400 text-sm font-medium">
                    +{technologies.length - 15} more
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Active Filters Summary */}
          {hasActiveFilters && (
            <div className="border-t border-white/10 pt-4">
              <h4 className="text-sm font-semibold text-gray-300 mb-2">Active Filters:</h4>
              <div className="flex flex-wrap gap-2">
                {Object.entries(filters)
                  .filter(([_, value]) => value !== 'All')
                  .map(([key, value]) => (
                    <span 
                      key={key}
                      className="bg-blue-500/20 border border-blue-400/30 text-blue-300 px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1"
                    >
                      <span>{key}: {value}</span>
                      <button 
                        onClick={() => handleFilterChange(key, 'All')}
                        className="hover:text-blue-200 transition-colors duration-200"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))
                }
              </div>
            </div>
          )}

          {/* Apply Button */}
          <div className="flex items-center justify-end mt-6 space-x-3">
            <button
              onClick={() => setIsOpen(false)}
              className="bg-gray-600 hover:bg-gray-500 text-white px-6 py-2 rounded-xl font-semibold transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.5);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(59, 130, 246, 0.7);
        }
      `}</style>
    </div>
  );
};

export default ProjectFilter;