import React, { useState, useEffect } from 'react';
import ProjectList from '../components/ProjectList';
import ProjectDetail from '../components/ProjectDetail';
import ProjectFilter from '../components/ProjectFilter';
import { Code, Sparkles, Search, Grid, List } from 'lucide-react';

const Projects = () => {
  const [projectsData, setProjectsData] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProjectsData();
  }, []);

  const fetchProjectsData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // TODO: Connect to the backend API when ready
      // const response = await fetch('http://localhost:8000/api/projects');
      // if (!response.ok) {
      //   throw new Error('Failed to fetch projects data');
      // }
      // const data = await response.json();
      // setProjectsData(data);
      
      // Using mock data for now
      const mockData = [
        {
          id: 1,
          title: "AI-Powered Code Review Assistant",
          description: "An intelligent system that automatically reviews code commits, detects bugs, and suggests improvements using machine learning algorithms.",
          category: "AI",
          technologies: ["Python", "TensorFlow", "FastAPI", "React", "Docker"],
          status: "completed",
          github: "https://github.com/example/code-review-ai",
          demo: "https://demo.code-review-ai.com",
          image: "/api/placeholder/600/400",
          features: [
            "Real-time code analysis",
            "Bug detection with 95% accuracy",
            "Performance optimization suggestions",
            "Integration with GitHub/GitLab"
          ],
          challenges: "Implementing accurate context-aware code analysis while maintaining fast response times.",
          learnings: "Gained deep understanding of AST parsing, machine learning for code analysis, and scalable API design.",
          timeline: "3 months",
          team: "Solo project",
          metrics: {
            users: "500+",
            accuracy: "95%",
            performance: "<2s response"
          }
        },
        {
          id: 2,
          title: "Real-Time Data Visualization Dashboard",
          description: "A comprehensive dashboard for visualizing real-time analytics data with interactive charts and customizable widgets.",
          category: "Data Science",
          technologies: ["React", "D3.js", "Node.js", "WebSocket", "MongoDB"],
          status: "in-progress",
          github: "https://github.com/example/data-viz-dashboard",
          demo: "https://demo.dataviz.com",
          image: "/api/placeholder/600/400",
          features: [
            "Real-time data streaming",
            "Interactive charts and graphs",
            "Customizable dashboard layouts",
            "Export and sharing capabilities"
          ],
          challenges: "Handling high-frequency data updates without performance degradation.",
          learnings: "Mastered WebSocket implementation, advanced D3.js techniques, and optimized rendering strategies.",
          timeline: "2 months (ongoing)",
          team: "2 developers",
          metrics: {
            dataPoints: "1M+/hour",
            latency: "<100ms",
            uptime: "99.9%"
          }
        },
        {
          id: 3,
          title: "E-Commerce Platform with Microservices",
          description: "A scalable e-commerce platform built with microservices architecture, featuring user management, product catalog, and payment processing.",
          category: "Web Development",
          technologies: ["React", "Node.js", "Docker", "Kubernetes", "PostgreSQL"],
          status: "completed",
          github: "https://github.com/example/ecommerce-platform",
          demo: "https://demo.ecommerce.com",
          image: "/api/placeholder/600/400",
          features: [
            "Microservices architecture",
            "User authentication and authorization",
            "Product catalog management",
            "Secure payment processing",
            "Order tracking system"
          ],
          challenges: "Designing inter-service communication and maintaining data consistency across services.",
          learnings: "Gained expertise in microservices patterns, container orchestration, and distributed system design.",
          timeline: "4 months",
          team: "4 developers",
          metrics: {
            services: "8 microservices",
            requests: "10K+/day",
            availability: "99.95%"
          }
        },
        {
          id: 4,
          title: "Machine Learning Model Deployment Pipeline",
          description: "An automated MLOps pipeline for training, validating, and deploying machine learning models with continuous monitoring.",
          category: "AI",
          technologies: ["Python", "MLflow", "Kubernetes", "Apache Airflow", "Prometheus"],
          status: "completed",
          github: "https://github.com/example/ml-pipeline",
          demo: "https://demo.ml-pipeline.com",
          image: "/api/placeholder/600/400",
          features: [
            "Automated model training",
            "A/B testing for model versions",
            "Real-time monitoring and alerting",
            "Rollback capabilities",
            "Performance tracking dashboard"
          ],
          challenges: "Implementing robust model versioning and ensuring zero-downtime deployments.",
          learnings: "Mastered MLOps practices, workflow orchestration, and production ML system design.",
          timeline: "2.5 months",
          team: "Solo project",
          metrics: {
            models: "15+ deployed",
            accuracy: "92% avg",
            deployment: "<5min"
          }
        },
        {
          id: 5,
          title: "Social Media Analytics Tool",
          description: "A comprehensive tool for analyzing social media engagement, sentiment analysis, and trend detection across multiple platforms.",
          category: "Data Science",
          technologies: ["Python", "Pandas", "Scikit-learn", "React", "PostgreSQL"],
          status: "planning",
          github: "https://github.com/example/social-analytics",
          demo: null,
          image: "/api/placeholder/600/400",
          features: [
            "Multi-platform data collection",
            "Sentiment analysis with NLP",
            "Trend detection algorithms",
            "Automated reporting",
            "Influencer identification"
          ],
          challenges: "Handling rate limits from social media APIs and processing large volumes of text data efficiently.",
          learnings: "Planning to explore advanced NLP techniques and distributed data processing.",
          timeline: "3 months (planned)",
          team: "Solo project",
          metrics: {
            platforms: "5+ planned",
            posts: "1M+/day target",
            accuracy: "90% target"
          }
        },
        {
          id: 6,
          title: "Progressive Web App for Task Management",
          description: "A modern PWA for task and project management with offline capabilities, real-time collaboration, and advanced productivity features.",
          category: "Web Development",
          technologies: ["React", "PWA", "IndexedDB", "WebRTC", "Node.js"],
          status: "in-progress",
          github: "https://github.com/example/task-pwa",
          demo: "https://demo.taskpwa.com",
          image: "/api/placeholder/600/400",
          features: [
            "Offline-first architecture",
            "Real-time collaboration",
            "Push notifications",
            "Advanced filtering and search",
            "Time tracking and reporting"
          ],
          challenges: "Implementing reliable offline sync and conflict resolution for collaborative features.",
          learnings: "Exploring advanced PWA patterns, offline storage strategies, and real-time communication.",
          timeline: "2 months (ongoing)",
          team: "Solo project",
          metrics: {
            offline: "100% functional",
            sync: "<1s conflict resolution",
            storage: "50MB+ offline"
          }
        }
      ];
      
      setTimeout(() => {
        setProjectsData(mockData);
        setFilteredProjects(mockData);
        setLoading(false);
      }, 1500);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleProjectSelect = (project) => {
    setSelectedProject(project);
  };

  const handleFilterChange = (filters) => {
    let filtered = projectsData;
    
    // Apply category filter
    if (filters.category && filters.category !== 'All') {
      filtered = filtered.filter(project => project.category === filters.category);
    }
    
    // Apply status filter
    if (filters.status && filters.status !== 'All') {
      filtered = filtered.filter(project => project.status === filters.status);
    }
    
    // Apply technology filter
    if (filters.technology && filters.technology !== 'All') {
      filtered = filtered.filter(project => 
        project.technologies.includes(filters.technology)
      );
    }
    
    // Apply search query
    if (searchQuery) {
      filtered = filtered.filter(project => 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some(tech => 
          tech.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
    
    setFilteredProjects(filtered);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    // Re-apply filters with new search query
    handleFilterChange({});
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="flex flex-col items-center space-y-6">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-400 border-t-transparent"></div>
              <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-xl animate-pulse"></div>
            </div>
            <div className="text-center">
              <p className="text-white text-xl font-semibold mb-2">Loading Projects</p>
              <p className="text-gray-400">Gathering my latest work and innovations...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-2xl p-8 max-w-md mx-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Code className="h-8 w-8 text-red-400" />
            </div>
            <p className="text-red-300 text-lg font-semibold mb-2">Failed to Load Projects</p>
            <p className="text-red-400 mb-6">{error}</p>
            <button 
              onClick={fetchProjectsData}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors duration-300"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {selectedProject ? (
        <ProjectDetail 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)}
          allProjects={projectsData}
          onProjectChange={handleProjectSelect}
        />
      ) : (
        <div className="relative z-10">
          {/* Header */}
          <header className="px-6 py-12">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center space-x-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-4 py-2 mb-6">
                  <Sparkles className="h-4 w-4 text-blue-400 animate-pulse" />
                  <span className="text-sm font-medium text-blue-300">Portfolio Showcase</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-black mb-6">
                  <span className="bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
                    My Projects
                  </span>
                </h1>
                
                <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                  Explore my journey through AI, data science, and web development. Each project represents a step forward in innovation and learning.
                </p>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto mb-8">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search projects, technologies, or descriptions..."
                      value={searchQuery}
                      onChange={(e) => handleSearch(e.target.value)}
                      className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                  <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-blue-400/30 rounded-2xl p-6">
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                      {projectsData.length}
                    </div>
                    <p className="text-gray-400 font-medium">Total Projects</p>
                  </div>
                  <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm border border-green-400/30 rounded-2xl p-6">
                    <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                      {projectsData.filter(p => p.status === 'completed').length}
                    </div>
                    <p className="text-gray-400 font-medium">Completed</p>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-2xl p-6">
                    <div className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">
                      {projectsData.filter(p => p.status === 'in-progress').length}
                    </div>
                    <p className="text-gray-400 font-medium">In Progress</p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-6">
                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                      {Array.from(new Set(projectsData.flatMap(p => p.technologies))).length}
                    </div>
                    <p className="text-gray-400 font-medium">Technologies</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="px-6 pb-12">
            <div className="max-w-7xl mx-auto">
              {/* Filter and View Controls */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
                <ProjectFilter 
                  projects={projectsData} 
                  onFilterChange={handleFilterChange}
                />
                
                <div className="flex items-center space-x-2">
                  <span className="text-gray-400 text-sm font-medium">View:</span>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-colors duration-300 ${
                      viewMode === 'grid'
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-colors duration-300 ${
                      viewMode === 'list'
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Projects List */}
              <ProjectList 
                projects={filteredProjects}
                onProjectSelect={handleProjectSelect}
                viewMode={viewMode}
                searchQuery={searchQuery}
              />
            </div>
          </main>
        </div>
      )}
      
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
    </div>
  );
};

export default Projects;