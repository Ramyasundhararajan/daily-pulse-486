import React, { useState, useEffect } from 'react';
import ToolSuggestions from '../components/ToolSuggestions';
import TrendingContent from '../components/TrendingContent';
import IdeaGenerator from '../components/IdeaGenerator';
import { RefreshCw, Sparkles, TrendingUp, Lightbulb } from 'lucide-react';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // TODO: Connect to the backend API when ready
      // const response = await fetch('http://localhost:8000/api/dashboard');
      // if (!response.ok) {
      //   throw new Error('Failed to fetch dashboard data');
      // }
      // const data = await response.json();
      // setDashboardData(data);
      
      // Using mock data for now
      const mockData = {
        tools: [
          {
            id: 1,
            name: "Claude 3.5 Sonnet",
            category: "AI Assistant",
            description: "Advanced AI model for complex reasoning and creative tasks",
            rating: 4.9,
            trending: true,
            tags: ["AI", "Writing", "Coding"]
          },
          {
            id: 2,
            name: "Midjourney V6",
            category: "AI Art",
            description: "Latest version with enhanced photorealism and style control",
            rating: 4.8,
            trending: false,
            tags: ["Art", "Design", "Creative"]
          },
          {
            id: 3,
            name: "GitHub Copilot X",
            category: "Development",
            description: "AI-powered coding assistant with chat and voice features",
            rating: 4.7,
            trending: true,
            tags: ["Coding", "Development", "Productivity"]
          }
        ],
        trending: [
          {
            id: 1,
            title: "The Rise of Multi-Modal AI",
            category: "Technology",
            readTime: 8,
            engagement: 2847,
            source: "TechCrunch",
            timestamp: "2 hours ago"
          },
          {
            id: 2,
            title: "Building Scalable React Applications",
            category: "Development",
            readTime: 12,
            engagement: 1923,
            source: "Dev.to",
            timestamp: "4 hours ago"
          },
          {
            id: 3,
            title: "Design Systems for AI Products",
            category: "Design",
            readTime: 6,
            engagement: 1456,
            source: "Medium",
            timestamp: "6 hours ago"
          }
        ],
        ideas: [
          {
            id: 1,
            title: "AI-Powered Code Review Assistant",
            description: "Build a tool that automatically reviews pull requests and suggests improvements",
            difficulty: "Medium",
            tags: ["AI", "Development", "Automation"],
            estimatedTime: "2-3 weeks"
          },
          {
            id: 2,
            title: "Personalized Learning Path Generator",
            description: "Create an app that generates custom learning paths based on user goals and current skills",
            difficulty: "Hard",
            tags: ["Education", "AI", "Personalization"],
            estimatedTime: "1-2 months"
          },
          {
            id: 3,
            title: "Voice-Controlled Task Manager",
            description: "Develop a productivity app that manages tasks through voice commands",
            difficulty: "Easy",
            tags: ["Productivity", "Voice", "Mobile"],
            estimatedTime: "1-2 weeks"
          }
        ]
      };
      
      setTimeout(() => {
        setDashboardData(mockData);
        setLastUpdated(new Date());
        setLoading(false);
      }, 1500);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchDashboardData();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="flex flex-col items-center space-y-6">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-purple-400 border-t-transparent"></div>
              <div className="absolute inset-0 rounded-full bg-purple-400/20 blur-xl animate-pulse"></div>
            </div>
            <div className="text-center">
              <p className="text-white text-xl font-semibold mb-2">Preparing Your Dashboard</p>
              <p className="text-gray-400">Gathering the latest AI tools and trends...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center">
        <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-2xl p-8 max-w-md mx-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="h-8 w-8 text-red-400" />
            </div>
            <p className="text-red-300 text-lg font-semibold mb-2">Dashboard Unavailable</p>
            <p className="text-red-400 mb-6">{error}</p>
            <button 
              onClick={handleRefresh}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors duration-300"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      <div className="relative z-10">
        {/* Header */}
        <header className="px-6 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
              <div>
                <h1 className="text-4xl md:text-6xl font-black mb-4">
                  <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    AI Dashboard
                  </span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl">
                  Your daily dose of cutting-edge AI tools, trending content, and innovative project ideas
                </p>
              </div>
              
              <div className="flex items-center space-x-4 mt-6 md:mt-0">
                <div className="text-right">
                  <p className="text-sm text-gray-400">Last updated</p>
                  <p className="text-white font-medium">{lastUpdated.toLocaleTimeString()}</p>
                </div>
                <button 
                  onClick={handleRefresh}
                  className="group bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/30 rounded-xl p-3 transition-all duration-300 transform hover:scale-105"
                  disabled={loading}
                >
                  <RefreshCw className={`h-5 w-5 text-purple-400 transition-transform duration-300 ${loading ? 'animate-spin' : 'group-hover:rotate-180'}`} />
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-blue-400/30 rounded-2xl p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-500 rounded-xl p-3">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-300 text-sm font-medium">New Tools Today</p>
                    <p className="text-2xl font-bold text-white">{dashboardData?.tools?.length || 0}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-500 rounded-xl p-3">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-purple-300 text-sm font-medium">Trending Articles</p>
                    <p className="text-2xl font-bold text-white">{dashboardData?.trending?.length || 0}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-2xl p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-yellow-500 rounded-xl p-3">
                    <Lightbulb className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-yellow-300 text-sm font-medium">Fresh Ideas</p>
                    <p className="text-2xl font-bold text-white">{dashboardData?.ideas?.length || 0}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-6 pb-12">
          <div className="max-w-7xl mx-auto space-y-12">
            <ToolSuggestions tools={dashboardData?.tools || []} />
            <TrendingContent content={dashboardData?.trending || []} />
            <IdeaGenerator ideas={dashboardData?.ideas || []} />
          </div>
        </main>
      </div>
      
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
    </div>
  );
};

export default Dashboard;