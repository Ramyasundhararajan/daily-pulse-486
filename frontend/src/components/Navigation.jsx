import React from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  FolderOpen, 
  BookOpen, 
  Mail, 
  Target, 
  Award,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const Navigation = () => {
  const navigationItems = [
    {
      id: 1,
      title: "About Me",
      description: "Get to know the person behind the code",
      icon: User,
      path: "/about",
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/20 to-cyan-500/20",
      delay: "delay-100"
    },
    {
      id: 2,
      title: "My Projects",
      description: "Explore my latest work and creations",
      icon: FolderOpen,
      path: "/projects",
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/20 to-pink-500/20",
      delay: "delay-200"
    },
    {
      id: 3,
      title: "Skills & Expertise",
      description: "Technologies and tools I work with",
      icon: Award,
      path: "/skills",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-500/20 to-emerald-500/20",
      delay: "delay-300"
    },
    {
      id: 4,
      title: "Daily Learning",
      description: "My journey of continuous growth",
      icon: BookOpen,
      path: "/learning",
      gradient: "from-yellow-500 to-orange-500",
      bgGradient: "from-yellow-500/20 to-orange-500/20",
      delay: "delay-400"
    },
    {
      id: 5,
      title: "Goals & Vision",
      description: "What drives me and where I'm heading",
      icon: Target,
      path: "/goals",
      gradient: "from-indigo-500 to-purple-500",
      bgGradient: "from-indigo-500/20 to-purple-500/20",
      delay: "delay-500"
    },
    {
      id: 6,
      title: "Let's Connect",
      description: "Reach out for collaborations",
      icon: Mail,
      path: "/contact",
      gradient: "from-rose-500 to-pink-500",
      bgGradient: "from-rose-500/20 to-pink-500/20",
      delay: "delay-600"
    }
  ];

  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse" />
            <span className="text-sm font-medium text-white/90">Explore My World</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Navigate My
            </span>
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mt-2">
              Digital Journey
            </span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover different aspects of my professional and personal growth
          </p>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up ${item.delay}`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${item.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:translate-x-2 transition-transform duration-300">
                    {item.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 mb-6">
                    {item.description}
                  </p>
                  
                  {/* Arrow */}
                  <div className="flex items-center text-gray-500 group-hover:text-white transition-colors duration-300">
                    <span className="text-sm font-medium mr-2">Explore</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
                
                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-500"></div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">
            Ready to collaborate or just want to say hi?
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-purple-500/25"
          >
            <Mail className="h-5 w-5" />
            <span>Get In Touch</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Navigation;