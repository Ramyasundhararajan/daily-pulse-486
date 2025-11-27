import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Zap, MousePointer, Filter, Search, ChevronDown, ChevronUp, Eye, Code, Calendar, Target } from 'lucide-react';

const SkillInteractivity = ({ skillsData, selectedCategory }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('level');
  const [filterCategory, setFilterCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [expandedSkill, setExpandedSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const getFilteredSkills = () => {
    if (!skillsData?.categories) return [];
    
    let allSkills = [];
    if (selectedCategory === 'all') {
      allSkills = skillsData.categories.flatMap(cat => 
        cat.skills.map(skill => ({ ...skill, categoryName: cat.name, categoryColor: cat.color }))
      );
    } else {
      const category = skillsData.categories.find(cat => cat.id === selectedCategory);
      if (category) {
        allSkills = category.skills.map(skill => ({ 
          ...skill, 
          categoryName: category.name, 
          categoryColor: category.color 
        }));
      }
    }
    
    // Apply search filter
    if (searchTerm) {
      allSkills = allSkills.filter(skill => 
        skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        skill.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply category filter
    if (filterCategory !== 'all') {
      allSkills = allSkills.filter(skill => skill.category === filterCategory);
    }
    
    // Apply sorting
    return allSkills.sort((a, b) => {
      switch (sortBy) {
        case 'level':
          return b.level - a.level;
        case 'experience':
          return b.yearsExp - a.yearsExp;
        case 'projects':
          return b.projects - a.projects;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  };

  const filteredSkills = getFilteredSkills();
  const skillCategories = [...new Set(filteredSkills.map(skill => skill.category))];

  const startAnimation = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 3000);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSortBy('level');
    setFilterCategory('all');
    setSelectedSkill(null);
    setExpandedSkill(null);
  };

  const getSkillColor = (skill, index) => {
    if (skill.categoryColor) {
      return skill.categoryColor;
    }
    const colors = [
      'from-purple-500 to-pink-500',
      'from-blue-500 to-cyan-500',
      'from-green-500 to-emerald-500',
      'from-yellow-500 to-orange-500',
      'from-red-500 to-rose-500'
    ];
    return colors[index % colors.length];
  };

  const getComparisonData = (skill) => {
    if (!selectedSkill) return null;
    
    return {
      levelDiff: skill.level - selectedSkill.level,
      expDiff: skill.yearsExp - selectedSkill.yearsExp,
      projectsDiff: skill.projects - selectedSkill.projects
    };
  };

  const renderSkillCard = (skill, index) => {
    const comparison = getComparisonData(skill);
    const isSelected = selectedSkill?.name === skill.name;
    const isExpanded = expandedSkill === skill.name;
    const isHovered = hoveredSkill === skill.name;

    return (
      <div 
        key={`${skill.name}-${index}`}
        className={`group relative bg-white/5 backdrop-blur-sm border rounded-3xl p-6 transition-all duration-500 transform cursor-pointer ${
          isAnimating ? 'animate-bounce' : ''
        } ${
          isSelected ? 'ring-2 ring-blue-400 bg-blue-500/20 scale-105' : 'hover:bg-white/10 hover:scale-105'
        } ${
          isHovered ? 'shadow-2xl shadow-purple-500/25' : ''
        } animate-fade-in-up delay-${(index + 1) * 50}`}
        onClick={() => setSelectedSkill(isSelected ? null : skill)}
        onMouseEnter={() => setHoveredSkill(skill.name)}
        onMouseLeave={() => setHoveredSkill(null)}
      >
        {/* Skill Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`text-lg font-bold transition-colors duration-300 ${
              isSelected ? 'text-blue-300' : 'text-white group-hover:text-purple-300'
            }`}>
              {skill.name}
            </h3>
            <p className="text-gray-400 text-sm">{skill.category}</p>
          </div>
          <div className="flex items-center space-x-2">
            {selectedSkill && !isSelected && comparison && (
              <div className="flex flex-col items-end space-y-1">
                <div className={`text-xs font-medium ${
                  comparison.levelDiff > 0 ? 'text-green-400' : comparison.levelDiff < 0 ? 'text-red-400' : 'text-gray-400'
                }`}>
                  {comparison.levelDiff > 0 ? '+' : ''}{comparison.levelDiff}%
                </div>
              </div>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setExpandedSkill(isExpanded ? null : skill.name);
              }}
              className="p-1 rounded-full hover:bg-white/20 transition-colors duration-300"
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4 text-gray-400" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Skill Level Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Proficiency</span>
            <span className="text-white font-bold">{skill.level}%</span>
          </div>
          <div className="relative h-3 bg-gray-700 rounded-full overflow-hidden">
            <div 
              className={`absolute inset-y-0 left-0 bg-gradient-to-r ${getSkillColor(skill, index)} rounded-full transition-all duration-1000 ${
                isAnimating ? 'animate-pulse' : ''
              } ${
                isHovered ? 'shadow-lg' : ''
              }`}
              style={{ width: `${skill.level}%` }}
            ></div>
            {isHovered && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center">
            <div className="text-lg font-bold text-white">{skill.yearsExp}</div>
            <div className="text-xs text-gray-400">Years Exp</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-white">{skill.projects}</div>
            <div className="text-xs text-gray-400">Projects</div>
          </div>
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-white/10 animate-fade-in-up">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Target className="h-4 w-4 text-purple-400" />
                <span className="text-sm text-gray-300">Level: {skill.level}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-blue-400" />
                <span className="text-sm text-gray-300">Experience: {skill.yearsExp} years</span>
              </div>
              <div className="flex items-center space-x-2">
                <Code className="h-4 w-4 text-green-400" />
                <span className="text-sm text-gray-300">Projects: {skill.projects}</span>
              </div>
              {selectedCategory === 'all' && (
                <div className="flex items-center space-x-2">
                  <Eye className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm text-gray-300">Category: {skill.categoryName}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Selection Indicator */}
        {isSelected && (
          <div className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold animate-pulse">
            ✓
          </div>
        )}

        {/* Hover Effect */}
        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-purple-500/5 to-transparent opacity-0 transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : ''
        }`}></div>
      </div>
    );
  };

  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-full px-4 py-2 mb-4">
          <MousePointer className="h-4 w-4 text-yellow-400 animate-pulse" />
          <span className="text-sm font-medium text-yellow-300">Interactive Experience</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Interactive Skills Explorer
          </span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Explore skills with interactive animations, comparisons, and detailed insights
        </p>
      </div>

      {/* Controls */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-xl pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="level" className="bg-gray-900">Sort by Level</option>
              <option value="experience" className="bg-gray-900">Sort by Experience</option>
              <option value="projects" className="bg-gray-900">Sort by Projects</option>
              <option value="name" className="bg-gray-900">Sort by Name</option>
            </select>

            <select 
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all" className="bg-gray-900">All Categories</option>
              {skillCategories.map(category => (
                <option key={category} value={category} className="bg-gray-900">{category}</option>
              ))}
            </select>

            <button
              onClick={startAnimation}
              disabled={isAnimating}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                isAnimating 
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white transform hover:scale-105'
              }`}
            >
              {isAnimating ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{isAnimating ? 'Animating...' : 'Animate'}</span>
            </button>

            <button
              onClick={resetFilters}
              className="flex items-center space-x-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 hover:text-red-300 px-4 py-2 rounded-xl font-medium transition-all duration-300"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Active Filters Display */}
        {(searchTerm || filterCategory !== 'all' || sortBy !== 'level') && (
          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-gray-400 text-sm">Active filters:</span>
              {searchTerm && (
                <span className="bg-purple-500/20 border border-purple-400/30 text-purple-300 px-2 py-1 rounded-full text-xs">
                  Search: {searchTerm}
                </span>
              )}
              {filterCategory !== 'all' && (
                <span className="bg-blue-500/20 border border-blue-400/30 text-blue-300 px-2 py-1 rounded-full text-xs">
                  Category: {filterCategory}
                </span>
              )}
              {sortBy !== 'level' && (
                <span className="bg-green-500/20 border border-green-400/30 text-green-300 px-2 py-1 rounded-full text-xs">
                  Sort: {sortBy}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Selected Skill Info */}
      {selectedSkill && (
        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border-2 border-blue-400/30 rounded-3xl p-6 animate-fade-in-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white">Selected: {selectedSkill.name}</h3>
            <button
              onClick={() => setSelectedSkill(null)}
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{selectedSkill.level}%</div>
              <div className="text-gray-400 text-sm">Proficiency</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">{selectedSkill.yearsExp}</div>
              <div className="text-gray-400 text-sm">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{selectedSkill.projects}</div>
              <div className="text-gray-400 text-sm">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-yellow-400">{selectedSkill.category}</div>
              <div className="text-gray-400 text-sm">Category</div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-blue-300">Click other skills to compare with {selectedSkill.name}</p>
          </div>
        </div>
      )}

      {/* Skills Grid */}
      {filteredSkills.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
            <Zap className="h-16 w-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No Skills Found</h3>
            <p className="text-gray-400">Try adjusting your search terms or filters.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => renderSkillCard(skill, index))}
        </div>
      )}

      {/* Results Summary */}
      <div className="text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
        <p className="text-gray-400">
          Showing <span className="text-white font-semibold">{filteredSkills.length}</span> of{' '}
          <span className="text-white font-semibold">
            {skillsData?.categories?.reduce((sum, cat) => sum + cat.totalSkills, 0) || 0}
          </span> total skills
          {selectedSkill && (
            <span className="ml-2">
              • <span className="text-blue-400 font-semibold">{selectedSkill.name}</span> selected for comparison
            </span>
          )}
        </p>
      </div>
    </section>
  );
};

export default SkillInteractivity;