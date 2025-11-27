import React from 'react';
import { ArrowRight, Sparkles, Code, Palette, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';

const IntroSection = ({ userData, highlights }) => {
  const stats = [
    {
      icon: Code,
      label: "Daily Learnings",
      value: highlights?.dailyLearnings || 0,
      gradient: "from-blue-400 to-cyan-400"
    },
    {
      icon: Palette,
      label: "Projects",
      value: highlights?.projects || 0,
      gradient: "from-purple-400 to-pink-400"
    },
    {
      icon: Coffee,
      label: "Skills",
      value: highlights?.skills || 0,
      gradient: "from-yellow-400 to-orange-400"
    }
  ];

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Main Intro */}
        <div className="mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse" />
            <span className="text-sm font-medium text-white/90">Welcome to my digital space</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6">
            <span className="block bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent animate-pulse">
              Hey, I'm
            </span>
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mt-2">
              {userData?.name || "Creative Developer"}
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 font-semibold mb-4 max-w-3xl mx-auto">
            {userData?.tagline || "Crafting Digital Experiences"}
          </p>
          
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8">
            {userData?.bio || "Building the future one line of code at a time. Passionate about creating innovative solutions and beautiful user experiences."}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link 
              to="/projects" 
              className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-purple-500/25 flex items-center space-x-2"
            >
              <span>View My Work</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link 
              to="/about" 
              className="group border-2 border-white/30 hover:border-white/50 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-white/10 backdrop-blur-sm flex items-center space-x-2"
            >
              <span>Learn More</span>
              <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={index}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r ${stat.gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <div className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                  {stat.value}+
                </div>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;