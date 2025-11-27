import React from 'react';
import { Brain, TrendingUp, Code, Star, Calendar, FolderOpen, Award, Target } from 'lucide-react';

const SkillOverview = ({ skillsData, selectedCategory }) => {
  const getCategoryIcon = (iconName) => {
    const icons = {
      'brain': Brain,
      'trending-up': TrendingUp,
      'code': Code
    };
    return icons[iconName] || Code;
  };

  const getSelectedCategoryData = () => {
    if (!skillsData?.categories) return null;
    
    if (selectedCategory === 'all') {
      return {
        name: 'All Skills',
        description: 'Complete overview of all technical skills across different categories',
        totalSkills: skillsData.categories.reduce((sum, cat) => sum + cat.totalSkills, 0),
        averageLevel: Math.round(
          skillsData.categories.reduce((sum, cat) => sum + (cat.averageLevel * cat.totalSkills), 0) /
          skillsData.categories.reduce((sum, cat) => sum + cat.totalSkills, 0)
        ),
        skills: skillsData.categories.flatMap(cat => cat.skills),
        color: 'from-purple-500 to-pink-500'
      };
    }
    
    return skillsData.categories.find(cat => cat.id === selectedCategory);
  };

  const categoryData = getSelectedCategoryData();

  if (!categoryData) return null;

  const getSkillsByProficiency = () => {
    const expert = categoryData.skills.filter(skill => skill.level >= 90);
    const advanced = categoryData.skills.filter(skill => skill.level >= 75 && skill.level < 90);
    const intermediate = categoryData.skills.filter(skill => skill.level >= 60 && skill.level < 75);
    const beginner = categoryData.skills.filter(skill => skill.level < 60);
    
    return { expert, advanced, intermediate, beginner };
  };

  const getTopSkills = () => {
    return [...categoryData.skills]
      .sort((a, b) => b.level - a.level)
      .slice(0, 5);
  };

  const getMostExperienced = () => {
    return [...categoryData.skills]
      .sort((a, b) => b.yearsExp - a.yearsExp)
      .slice(0, 3);
  };

  const getMostProjected = () => {
    return [...categoryData.skills]
      .sort((a, b) => b.projects - a.projects)
      .slice(0, 3);
  };

  const proficiencyLevels = getSkillsByProficiency();
  const topSkills = getTopSkills();
  const mostExperienced = getMostExperienced();
  const mostProjected = getMostProjected();

  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-full px-4 py-2 mb-4">
          <Star className="h-4 w-4 text-green-400" />
          <span className="text-sm font-medium text-green-300">Skills Overview</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {categoryData.name} Analysis
          </span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          {categoryData.description}
        </p>
      </div>

      {/* Category Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`bg-gradient-to-r ${categoryData.color}/20 backdrop-blur-sm border border-white/20 rounded-3xl p-8 text-center`}>
          <div className={`bg-gradient-to-r ${categoryData.color} rounded-2xl p-4 w-fit mx-auto mb-4`}>
            <FolderOpen className="h-8 w-8 text-white" />
          </div>
          <div className="text-3xl font-bold text-white mb-2">{categoryData.totalSkills}</div>
          <p className="text-gray-400">Total Skills</p>
        </div>
        
        <div className={`bg-gradient-to-r ${categoryData.color}/20 backdrop-blur-sm border border-white/20 rounded-3xl p-8 text-center`}>
          <div className={`bg-gradient-to-r ${categoryData.color} rounded-2xl p-4 w-fit mx-auto mb-4`}>
            <Target className="h-8 w-8 text-white" />
          </div>
          <div className="text-3xl font-bold text-white mb-2">{categoryData.averageLevel}%</div>
          <p className="text-gray-400">Average Level</p>
        </div>
        
        <div className={`bg-gradient-to-r ${categoryData.color}/20 backdrop-blur-sm border border-white/20 rounded-3xl p-8 text-center`}>
          <div className={`bg-gradient-to-r ${categoryData.color} rounded-2xl p-4 w-fit mx-auto mb-4`}>
            <Award className="h-8 w-8 text-white" />
          </div>
          <div className="text-3xl font-bold text-white mb-2">{proficiencyLevels.expert.length}</div>
          <p className="text-gray-400">Expert Level</p>
        </div>
      </div>

      {/* Proficiency Distribution */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl p-2">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
          <span>Proficiency Distribution</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Expert', count: proficiencyLevels.expert.length, color: 'from-green-500 to-emerald-500', range: '90-100%' },
            { label: 'Advanced', count: proficiencyLevels.advanced.length, color: 'from-blue-500 to-cyan-500', range: '75-89%' },
            { label: 'Intermediate', count: proficiencyLevels.intermediate.length, color: 'from-yellow-500 to-orange-500', range: '60-74%' },
            { label: 'Beginner', count: proficiencyLevels.beginner.length, color: 'from-red-500 to-pink-500', range: 'Below 60%' }
          ].map((level, index) => (
            <div key={level.label} className={`bg-white/5 border border-white/10 rounded-2xl p-6 text-center animate-fade-in-up delay-${(index + 1) * 100}`}>
              <div className={`bg-gradient-to-r ${level.color} rounded-xl p-3 w-fit mx-auto mb-4`}>
                <Star className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{level.count}</div>
              <div className="text-white font-semibold mb-1">{level.label}</div>
              <div className="text-gray-400 text-sm">{level.range}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Skills Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Highest Proficiency */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-3">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-2">
              <Award className="h-5 w-5 text-white" />
            </div>
            <span>Top Skills by Proficiency</span>
          </h3>
          <div className="space-y-4">
            {topSkills.map((skill, index) => (
              <div key={skill.name} className={`flex items-center space-x-4 animate-fade-in-right delay-${(index + 1) * 100}`}>
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-semibold">{skill.name}</span>
                    <span className="text-yellow-400 font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Experienced */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-3">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-2">
              <Calendar className="h-5 w-5 text-white" />
            </div>
            <span>Most Experienced</span>
          </h3>
          <div className="space-y-4">
            {mostExperienced.map((skill, index) => (
              <div key={skill.name} className={`bg-white/5 border border-white/10 rounded-2xl p-4 animate-fade-in-up delay-${(index + 1) * 100}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-semibold">{skill.name}</span>
                  <span className="text-purple-400 font-bold">{skill.yearsExp} years</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Proficiency: {skill.level}%</span>
                  <span className="text-gray-400">{skill.projects} projects</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Leaders */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl p-2">
            <FolderOpen className="h-6 w-6 text-white" />
          </div>
          <span>Most Used in Projects</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mostProjected.map((skill, index) => (
            <div key={skill.name} className={`bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 rounded-2xl p-6 text-center animate-fade-in-up delay-${(index + 1) * 150}`}>
              <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl p-3 w-fit mx-auto mb-4">
                <FolderOpen className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-white font-bold text-lg mb-2">{skill.name}</h4>
              <div className="text-2xl font-bold text-cyan-400 mb-1">{skill.projects}</div>
              <div className="text-gray-400 text-sm mb-3">Projects</div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Level: {skill.level}%</span>
                <span className="text-gray-400">{skill.yearsExp}y exp</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skill Categories Breakdown */}
      {selectedCategory === 'all' && (
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-2">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <span>Category Breakdown</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillsData?.categories?.map((category, index) => {
              const IconComponent = getCategoryIcon(category.icon);
              return (
                <div key={category.id} className={`bg-gradient-to-r ${category.color}/20 border border-white/20 rounded-2xl p-6 animate-fade-in-up delay-${(index + 1) * 100}`}>
                  <div className={`bg-gradient-to-r ${category.color} rounded-xl p-3 w-fit mb-4`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-white font-bold text-lg mb-2">{category.name}</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-2xl font-bold text-white">{category.totalSkills}</div>
                      <div className="text-gray-400">Skills</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">{category.averageLevel}%</div>
                      <div className="text-gray-400">Avg Level</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

export default SkillOverview;