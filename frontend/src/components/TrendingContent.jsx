import React, { useState } from 'react';
import { TrendingUp, Clock, Users, ExternalLink, Share2, Bookmark, Filter } from 'lucide-react';

const TrendingContent = ({ content }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('engagement');

  const categories = ['All', 'Technology', 'Development', 'Design', 'AI/ML', 'Startup'];
  const sortOptions = [
    { value: 'engagement', label: 'Most Popular' },
    { value: 'recent', label: 'Most Recent' },
    { value: 'readTime', label: 'Quick Reads' }
  ];

  const filteredContent = selectedCategory === 'All' 
    ? content 
    : content.filter(item => item.category === selectedCategory);

  const sortedContent = [...filteredContent].sort((a, b) => {
    switch (sortBy) {
      case 'engagement':
        return b.engagement - a.engagement;
      case 'recent':
        return new Date(b.timestamp) - new Date(a.timestamp);
      case 'readTime':
        return a.readTime - b.readTime;
      default:
        return 0;
    }
  });

  const getCategoryColor = (category) => {
    const colors = {
      'Technology': 'from-blue-500 to-cyan-500',
      'Development': 'from-green-500 to-emerald-500',
      'Design': 'from-purple-500 to-pink-500',
      'AI/ML': 'from-orange-500 to-red-500',
      'Startup': 'from-yellow-500 to-orange-500'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const getEngagementLevel = (engagement) => {
    if (engagement > 2000) return { level: 'High', color: 'text-green-400' };
    if (engagement > 1000) return { level: 'Medium', color: 'text-yellow-400' };
    return { level: 'Growing', color: 'text-blue-400' };
  };

  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center space-x-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-full px-4 py-2 mb-4">
            <TrendingUp className="h-4 w-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">Hot Topics</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Trending Content
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Stay updated with the latest discussions and insights from the tech community</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center space-x-3">
          <Filter className="h-5 w-5 text-gray-400" />
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-gray-900 text-white">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Content Grid */}
      <div className="space-y-6">
        {sortedContent.map((item, index) => {
          const engagementInfo = getEngagementLevel(item.engagement);
          return (
            <div 
              key={item.id}
              className={`group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all duration-500 animate-fade-in-up delay-${(index + 1) * 100}`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                {/* Content Info */}
                <div className="flex-1 lg:pr-6">
                  {/* Category and Status */}
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`bg-gradient-to-r ${getCategoryColor(item.category)} rounded-full px-3 py-1`}>
                      <span className="text-xs font-semibold text-white">{item.category}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className={`h-4 w-4 ${engagementInfo.color}`} />
                      <span className={`text-sm font-medium ${engagementInfo.color}`}>
                        {engagementInfo.level} Engagement
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{item.readTime} min read</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{item.engagement.toLocaleString()} engagements</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>by {item.source}</span>
                      <span>•</span>
                      <span>{item.timestamp}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                  <button className="group/btn p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300">
                    <Bookmark className="h-5 w-5 text-gray-400 group-hover/btn:text-yellow-400 transition-colors duration-300" />
                  </button>
                  <button className="group/btn p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300">
                    <Share2 className="h-5 w-5 text-gray-400 group-hover/btn:text-blue-400 transition-colors duration-300" />
                  </button>
                  <button className="group/btn bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white px-6 py-2 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                    <span>Read More</span>
                    <ExternalLink className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>

              {/* Engagement Bar */}
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                  <span>Engagement Level</span>
                  <span className={engagementInfo.color}>{item.engagement.toLocaleString()} interactions</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full bg-gradient-to-r ${getCategoryColor(item.category)} transition-all duration-1000`}
                    style={{ width: `${Math.min((item.engagement / 3000) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {sortedContent.length === 0 && (
        <div className="text-center py-12">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
            <TrendingUp className="h-16 w-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No trending content found</h3>
            <p className="text-gray-400">Try selecting a different category or check back later for fresh content.</p>
          </div>
        </div>
      )}

      {/* Load More Button */}
      {sortedContent.length > 0 && (
        <div className="text-center">
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
            Load More Articles
          </button>
        </div>
      )}
    </section>
  );
};

export default TrendingContent;