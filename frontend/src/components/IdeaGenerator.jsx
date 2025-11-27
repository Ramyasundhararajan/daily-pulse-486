import React, { useState } from 'react';
import { Lightbulb, Shuffle, Clock, Tag, Zap, Rocket, Star, Copy, CheckCircle } from 'lucide-react';

const IdeaGenerator = ({ ideas }) => {
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [copiedIdea, setCopiedIdea] = useState(null);
  const [filterDifficulty, setFilterDifficulty] = useState('All');

  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'Easy': 'from-green-500 to-emerald-500',
      'Medium': 'from-yellow-500 to-orange-500',
      'Hard': 'from-red-500 to-pink-500'
    };
    return colors[difficulty] || 'from-gray-500 to-gray-600';
  };

  const getDifficultyIcon = (difficulty) => {
    const icons = {
      'Easy': Star,
      'Medium': Zap,
      'Hard': Rocket
    };
    return icons[difficulty] || Star;
  };

  const filteredIdeas = filterDifficulty === 'All' 
    ? ideas 
    : ideas.filter(idea => idea.difficulty === filterDifficulty);

  const getRandomIdea = () => {
    const randomIndex = Math.floor(Math.random() * filteredIdeas.length);
    setSelectedIdea(filteredIdeas[randomIndex]);
  };

  const copyIdeaToClipboard = async (idea) => {
    const ideaText = `Project Idea: ${idea.title}\n\nDescription: ${idea.description}\n\nDifficulty: ${idea.difficulty}\nEstimated Time: ${idea.estimatedTime}\nTags: ${idea.tags.join(', ')}`;
    
    try {
      await navigator.clipboard.writeText(ideaText);
      setCopiedIdea(idea.id);
      setTimeout(() => setCopiedIdea(null), 2000);
    } catch (err) {
      console.error('Failed to copy idea:', err);
    }
  };

  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center space-x-2 bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-full px-4 py-2 mb-4">
            <Lightbulb className="h-4 w-4 text-yellow-400" />
            <span className="text-sm font-medium text-yellow-300">Creative Spark</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Project Idea Generator
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Fresh project ideas to fuel your creativity and expand your portfolio</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-6 md:mt-0">
          <button 
            onClick={getRandomIdea}
            className="group bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-yellow-500/25 flex items-center space-x-2"
          >
            <Shuffle className="h-5 w-5 group-hover:rotate-180 transition-transform duration-300" />
            <span>Random Idea</span>
          </button>
        </div>
      </div>

      {/* Difficulty Filter */}
      <div className="flex flex-wrap gap-3">
        {difficulties.map((difficulty) => (
          <button
            key={difficulty}
            onClick={() => setFilterDifficulty(difficulty)}
            className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
              filterDifficulty === difficulty
                ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-500/25'
                : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
            }`}
          >
            {difficulty}
          </button>
        ))}
      </div>

      {/* Featured Random Idea */}
      {selectedIdea && (
        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm border-2 border-yellow-400/30 rounded-3xl p-8 animate-fade-in-up">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-3">
                <Lightbulb className="h-8 w-8 text-white" />
              </div>
              <div>
                <p className="text-yellow-300 text-sm font-medium mb-1">Featured Random Idea</p>
                <h3 className="text-2xl font-bold text-white">{selectedIdea.title}</h3>
              </div>
            </div>
            
            <button
              onClick={() => copyIdeaToClipboard(selectedIdea)}
              className="group p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300"
            >
              {copiedIdea === selectedIdea.id ? (
                <CheckCircle className="h-5 w-5 text-green-400" />
              ) : (
                <Copy className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
              )}
            </button>
          </div>
          
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            {selectedIdea.description}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center space-x-3">
              <div className={`bg-gradient-to-r ${getDifficultyColor(selectedIdea.difficulty)} rounded-xl p-2`}>
                {React.createElement(getDifficultyIcon(selectedIdea.difficulty), { className: "h-5 w-5 text-white" })}
              </div>
              <div>
                <p className="text-gray-400 text-sm">Difficulty</p>
                <p className="text-white font-semibold">{selectedIdea.difficulty}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-2">
                <Clock className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Estimated Time</p>
                <p className="text-white font-semibold">{selectedIdea.estimatedTime}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-2">
                <Tag className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Categories</p>
                <p className="text-white font-semibold">{selectedIdea.tags.length} tags</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {selectedIdea.tags.map((tag, index) => (
              <span 
                key={index}
                className="bg-white/10 text-yellow-300 px-3 py-1 rounded-full text-sm font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Ideas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIdeas.map((idea, index) => {
          const DifficultyIcon = getDifficultyIcon(idea.difficulty);
          return (
            <div 
              key={idea.id}
              className={`group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all duration-500 transform hover:scale-105 animate-fade-in-up delay-${(index + 1) * 100}`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`bg-gradient-to-r ${getDifficultyColor(idea.difficulty)} rounded-xl p-3 mb-4`}>
                  <DifficultyIcon className="h-6 w-6 text-white" />
                </div>
                <button
                  onClick={() => copyIdeaToClipboard(idea)}
                  className="group/btn p-2 hover:bg-white/20 rounded-xl transition-all duration-300"
                >
                  {copiedIdea === idea.id ? (
                    <CheckCircle className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 group-hover/btn:text-white transition-colors duration-300" />
                  )}
                </button>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-300 transition-colors duration-300">
                {idea.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-4 leading-relaxed">
                {idea.description}
              </p>

              {/* Meta Info */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-gray-500 text-sm mb-1">Difficulty</p>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getDifficultyColor(idea.difficulty)}`}></div>
                    <span className="text-white font-medium">{idea.difficulty}</span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Time</p>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-3 w-3 text-blue-400" />
                    <span className="text-white font-medium">{idea.estimatedTime}</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {idea.tags.slice(0, 3).map((tag, tagIndex) => (
                  <span 
                    key={tagIndex}
                    className="bg-white/10 text-gray-300 px-2 py-1 rounded-full text-xs font-medium"
                  >
                    #{tag}
                  </span>
                ))}
                {idea.tags.length > 3 && (
                  <span className="bg-white/10 text-gray-300 px-2 py-1 rounded-full text-xs font-medium">
                    +{idea.tags.length - 3} more
                  </span>
                )}
              </div>

              {/* Action Button */}
              <button 
                onClick={() => setSelectedIdea(idea)}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Lightbulb className="h-4 w-4" />
                <span>Explore Idea</span>
              </button>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredIdeas.length === 0 && (
        <div className="text-center py-12">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
            <Lightbulb className="h-16 w-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No ideas found</h3>
            <p className="text-gray-400 mb-6">Try selecting a different difficulty level or check back later for fresh ideas.</p>
            <button 
              onClick={() => setFilterDifficulty('All')}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-xl font-semibold transition-colors duration-300"
            >
              Show All Ideas
            </button>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 backdrop-blur-sm border border-yellow-400/20 rounded-3xl p-8 text-center">
        <h3 className="text-2xl font-bold text-white mb-3">Got Your Own Idea?</h3>
        <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
          Share your creative project ideas with the community and inspire others to build amazing things.
        </p>
        <button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-yellow-500/25">
          Submit Your Idea
        </button>
      </div>
    </section>
  );
};

export default IdeaGenerator;