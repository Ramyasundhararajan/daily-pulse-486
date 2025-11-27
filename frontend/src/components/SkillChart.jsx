import React, { useState, useEffect } from 'react';
import { BarChart3, PieChart, TrendingUp, Filter } from 'lucide-react';

const SkillChart = ({ skillsData, selectedCategory }) => {
  const [chartType, setChartType] = useState('bar');
  const [sortBy, setSortBy] = useState('level');
  const [animationDelay, setAnimationDelay] = useState(0);

  useEffect(() => {
    setAnimationDelay(100);
  }, [selectedCategory, chartType]);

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
  const maxLevel = Math.max(...filteredSkills.map(skill => skill.level), 0);
  const maxProjects = Math.max(...filteredSkills.map(skill => skill.projects), 0);
  const maxExperience = Math.max(...filteredSkills.map(skill => skill.yearsExp), 0);

  const getSkillColor = (skill, index) => {
    if (selectedCategory !== 'all' && skill.categoryColor) {
      return skill.categoryColor;
    }
    
    const colors = [
      'from-purple-500 to-pink-500',
      'from-blue-500 to-cyan-500',
      'from-green-500 to-emerald-500',
      'from-yellow-500 to-orange-500',
      'from-red-500 to-rose-500',
      'from-indigo-500 to-purple-500'
    ];
    return colors[index % colors.length];
  };

  const renderBarChart = () => {
    return (
      <div className="space-y-4">
        {filteredSkills.map((skill, index) => {
          const percentage = (skill.level / maxLevel) * 100;
          return (
            <div 
              key={`${skill.name}-${index}`}
              className={`group animate-fade-in-right delay-${(index + 1) * 50}`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <span className="text-white font-semibold">{skill.name}</span>
                  {selectedCategory === 'all' && (
                    <span className="text-gray-400 text-sm">({skill.categoryName})</span>
                  )}
                </div>
                <div className="flex items-center space-x-4 text-sm">
                  <span className="text-gray-400">{skill.yearsExp}y exp</span>
                  <span className="text-gray-400">{skill.projects} projects</span>
                  <span className="text-white font-bold">{skill.level}%</span>
                </div>
              </div>
              <div className="relative h-3 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`absolute inset-y-0 left-0 bg-gradient-to-r ${getSkillColor(skill, index)} rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg`}
                  style={{ 
                    width: `${percentage}%`,
                    animationDelay: `${index * 100}ms`
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderPieChart = () => {
    const categoryStats = {};
    filteredSkills.forEach(skill => {
      const category = skill.categoryName || 'Other';
      if (!categoryStats[category]) {
        categoryStats[category] = {
          count: 0,
          totalLevel: 0,
          color: skill.categoryColor || 'from-gray-500 to-gray-600'
        };
      }
      categoryStats[category].count++;
      categoryStats[category].totalLevel += skill.level;
    });

    const categories = Object.entries(categoryStats).map(([name, stats]) => ({
      name,
      count: stats.count,
      averageLevel: Math.round(stats.totalLevel / stats.count),
      color: stats.color
    }));

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <div 
            key={category.name}
            className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 animate-fade-in-up delay-${(index + 1) * 100}`}
          >
            <div className={`bg-gradient-to-r ${category.color} rounded-2xl p-4 mb-4`}>
              <PieChart className="h-8 w-8 text-white mx-auto" />
            </div>
            <h3 className="text-white font-bold text-lg mb-3 text-center">{category.name}</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Skills Count</span>
                <span className="text-white font-semibold">{category.count}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Avg Level</span>
                <span className="text-white font-semibold">{category.averageLevel}%</span>
              </div>
            </div>
            <div className="mt-4 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${category.color} transition-all duration-1000`}
                style={{ width: `${category.averageLevel}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderRadarChart = () => {
    const topSkills = filteredSkills.slice(0, 8);
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Skills Radar */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
          <h3 className="text-xl font-bold text-white mb-6 text-center">Top Skills Overview</h3>
          <div className="relative w-64 h-64 mx-auto">
            {/* Radar Background */}
            <svg className="w-full h-full" viewBox="0 0 200 200">
              {/* Grid circles */}
              {[20, 40, 60, 80].map((radius, i) => (
                <circle 
                  key={i}
                  cx="100" 
                  cy="100" 
                  r={radius} 
                  fill="none" 
                  stroke="rgba(255,255,255,0.1)" 
                  strokeWidth="1"
                />
              ))}
              
              {/* Grid lines */}
              {topSkills.map((_, index) => {
                const angle = (index * 360) / topSkills.length - 90;
                const x2 = 100 + 80 * Math.cos(angle * Math.PI / 180);
                const y2 = 100 + 80 * Math.sin(angle * Math.PI / 180);
                return (
                  <line
                    key={index}
                    x1="100"
                    y1="100"
                    x2={x2}
                    y2={y2}
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="1"
                  />
                );
              })}
              
              {/* Skill points */}
              {topSkills.map((skill, index) => {
                const angle = (index * 360) / topSkills.length - 90;
                const radius = (skill.level / 100) * 80;
                const x = 100 + radius * Math.cos(angle * Math.PI / 180);
                const y = 100 + radius * Math.sin(angle * Math.PI / 180);
                return (
                  <g key={index}>
                    <circle
                      cx={x}
                      cy={y}
                      r="4"
                      fill="url(#gradient)" 
                      className="animate-pulse"
                    />
                    <text
                      x={100 + 90 * Math.cos(angle * Math.PI / 180)}
                      y={100 + 90 * Math.sin(angle * Math.PI / 180)}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="white"
                      fontSize="8"
                      fontWeight="bold"
                    >
                      {skill.name}
                    </text>
                  </g>
                );
              })}
              
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Experience vs Projects Chart */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
          <h3 className="text-xl font-bold text-white mb-6 text-center">Experience vs Projects</h3>
          <div className="relative h-64">
            <div className="absolute inset-0 flex items-end justify-around">
              {topSkills.map((skill, index) => {
                const expHeight = (skill.yearsExp / maxExperience) * 100;
                const projectHeight = (skill.projects / maxProjects) * 100;
                return (
                  <div key={index} className="flex flex-col items-center space-y-2">
                    <div className="flex items-end space-x-1 h-32">
                      <div 
                        className={`w-3 bg-gradient-to-t from-blue-500 to-cyan-500 rounded-t transition-all duration-1000 delay-${index * 100}`}
                        style={{ height: `${expHeight}%` }}
                        title={`${skill.yearsExp} years experience`}
                      ></div>
                      <div 
                        className={`w-3 bg-gradient-to-t from-purple-500 to-pink-500 rounded-t transition-all duration-1000 delay-${index * 100 + 200}`}
                        style={{ height: `${projectHeight}%` }}
                        title={`${skill.projects} projects`}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-400 text-center transform -rotate-45 origin-top">
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded"></div>
              <span className="text-sm text-gray-400">Experience</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded"></div>
              <span className="text-sm text-gray-400">Projects</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-4 py-2 mb-4">
            <BarChart3 className="h-4 w-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">Visual Analytics</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Skills Visualization
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Interactive charts showing proficiency levels, experience, and project involvement
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Chart Type Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-gray-400 text-sm font-medium">Chart Type:</span>
          <div className="flex bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-1">
            {[
              { id: 'bar', label: 'Bar', icon: BarChart3 },
              { id: 'pie', label: 'Category', icon: PieChart },
              { id: 'radar', label: 'Radar', icon: TrendingUp }
            ].map((type) => {
              const IconComponent = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setChartType(type.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                    chartType === type.id
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  <span>{type.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sort Selector */}
        {chartType === 'bar' && (
          <div className="flex items-center space-x-3">
            <Filter className="h-5 w-5 text-gray-400" />
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="level" className="bg-gray-900 text-white">Sort by Level</option>
              <option value="experience" className="bg-gray-900 text-white">Sort by Experience</option>
              <option value="projects" className="bg-gray-900 text-white">Sort by Projects</option>
              <option value="name" className="bg-gray-900 text-white">Sort by Name</option>
            </select>
          </div>
        )}
      </div>

      {/* Chart Container */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
        {filteredSkills.length === 0 ? (
          <div className="text-center py-12">
            <BarChart3 className="h-16 w-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No Skills to Display</h3>
            <p className="text-gray-400">Select a different category or check your data.</p>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            {chartType === 'bar' && renderBarChart()}
            {chartType === 'pie' && renderPieChart()}
            {chartType === 'radar' && renderRadarChart()}
          </div>
        )}
      </div>

      {/* Chart Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-400 mb-1">
            {Math.round(filteredSkills.reduce((sum, skill) => sum + skill.level, 0) / filteredSkills.length) || 0}%
          </div>
          <p className="text-gray-400 text-sm">Avg Proficiency</p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-green-400 mb-1">
            {Math.round(filteredSkills.reduce((sum, skill) => sum + skill.yearsExp, 0) / filteredSkills.length * 10) / 10 || 0}
          </div>
          <p className="text-gray-400 text-sm">Avg Experience</p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-purple-400 mb-1">
            {Math.round(filteredSkills.reduce((sum, skill) => sum + skill.projects, 0) / filteredSkills.length) || 0}
          </div>
          <p className="text-gray-400 text-sm">Avg Projects</p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-yellow-400 mb-1">
            {filteredSkills.length}
          </div>
          <p className="text-gray-400 text-sm">Total Skills</p>
        </div>
      </div>
    </section>
  );
};

export default SkillChart;