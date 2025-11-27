import React, { useState } from 'react';
import { Star, Zap, ExternalLink, Bookmark, BookmarkCheck, TrendingUp } from 'lucide-react';

const ToolSuggestions = ({ tools }) => {
  const [bookmarkedTools, setBookmarkedTools] = useState(new Set());
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'AI Assistant', 'AI Art', 'Development', 'Productivity', 'Design'];

  const toggleBookmark = (toolId) => {
    setBookmarkedTools(prev => {
      const newSet = new Set(prev);
      if (newSet.has(toolId)) {
        newSet.delete(toolId);
      } else {
        newSet.add(toolId);
      }
      return newSet;
    });
  };

  const filteredTools = selectedCategory === 'All' 
    ? tools 
    : tools.filter(tool => tool.category === selectedCategory);

  const getDifficultyColor = (category) => {
    const colors = {
      'AI Assistant': 'from-blue-500 to-cyan-500',
      'AI Art': 'from-purple-500 to-pink-500',
      'Development': 'from-green-500 to-emerald-500',
      'Productivity': 'from-yellow-500 to-orange-500',
      'Design': 'from-rose-500 to-pink-500'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-4 py-2 mb-4">
            <Zap className="h-4 w-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">Daily Recommendations</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              AI Tool Suggestions
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Discover the latest and most powerful AI tools for your projects</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map((tool, index) => (
          <div 
            key={tool.id}
            className={`group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all duration-500 transform hover:scale-105 animate-fade-in-up delay-${(index + 1) * 100}`}
          >
            {/* Tool Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                    {tool.name}
                  </h3>
                  {tool.trending && (
                    <div className="flex items-center space-x-1 bg-orange-500/20 border border-orange-400/30 rounded-full px-2 py-1">
                      <TrendingUp className="h-3 w-3 text-orange-400" />
                      <span className="text-xs font-medium text-orange-300">Trending</span>
                    </div>
                  )}
                </div>
                <div className={`inline-block bg-gradient-to-r ${getDifficultyColor(tool.category)} rounded-full px-3 py-1 mb-3`}>
                  <span className="text-xs font-semibold text-white">{tool.category}</span>
                </div>
              </div>
              
              <button
                onClick={() => toggleBookmark(tool.id)}
                className="p-2 hover:bg-white/20 rounded-full transition-colors duration-300"
              >
                {bookmarkedTools.has(tool.id) ? (
                  <BookmarkCheck className="h-5 w-5 text-yellow-400" />
                ) : (
                  <Bookmark className="h-5 w-5 text-gray-400 group-hover:text-yellow-400" />
                )}
              </button>
            </div>

            {/* Description */}
            <p className="text-gray-400 mb-4 leading-relaxed">
              {tool.description}
            </p>

            {/* Rating */}
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4 w-4 ${
                      i < Math.floor(tool.rating) 
                        ? 'text-yellow-400 fill-current' 
                        : 'text-gray-600'
                    }`} 
                  />
                ))}
              </div>
              <span className="text-white font-semibold">{tool.rating}</span>
              <span className="text-gray-500 text-sm">(4.2k reviews)</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {tool.tags.map((tag, tagIndex) => (
                <span 
                  key={tagIndex}
                  className="bg-white/10 text-gray-300 px-2 py-1 rounded-full text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 group">
                <span>Try Now</span>
                <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-xl font-semibold transition-all duration-300">
                Learn More
              </button>
            </div>

            {/* Hover Effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTools.length === 0 && (
        <div className="text-center py-12">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
            <Zap className="h-16 w-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No tools found</h3>
            <p className="text-gray-400">Try selecting a different category or check back later for new suggestions.</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default ToolSuggestions;