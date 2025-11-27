import React, { useState } from 'react';
import { Sparkles, MapPin, Calendar, User, ChevronDown, ChevronUp, Heart, Zap, BookOpen } from 'lucide-react';

const AboutIntro = ({ aboutData }) => {
  const [expandedSection, setExpandedSection] = useState('intro');
  const [showAllFacts, setShowAllFacts] = useState(false);

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="space-y-8">
      {/* Personal Info Header */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 animate-fade-in-up">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">
              {aboutData?.profile?.name || 'Alex Rivera'}
            </h2>
            <p className="text-purple-300 font-semibold mb-4">
              {aboutData?.profile?.title || 'Full-Stack Developer & AI Enthusiast'}
            </p>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-3">
            <User className="h-6 w-6 text-white" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-2">
              <MapPin className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Location</p>
              <p className="text-white font-medium">{aboutData?.profile?.location || 'San Francisco, CA'}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-2">
              <Calendar className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Age</p>
              <p className="text-white font-medium">{aboutData?.profile?.age || 24} years old</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-2">
              <Heart className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Pronouns</p>
              <p className="text-white font-medium">{aboutData?.profile?.pronouns || 'they/them'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Story Introduction */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 animate-fade-in-up delay-100">
        <button
          onClick={() => toggleSection('intro')}
          className="w-full flex items-center justify-between mb-6"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-2">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">My Story</h3>
          </div>
          {expandedSection === 'intro' ? (
            <ChevronUp className="h-5 w-5 text-gray-400" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-400" />
          )}
        </button>
        
        {expandedSection === 'intro' && (
          <div className="animate-fade-in-up">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {aboutData?.story?.intro || "Hey there! I'm Alex, a passionate developer who believes technology can make the world a better place. My journey started with curiosity and evolved into a mission to create innovative solutions."}
            </p>
            
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-400/20 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl p-2">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <h4 className="text-lg font-bold text-white">Philosophy</h4>
              </div>
              <p className="text-blue-200 leading-relaxed">
                {aboutData?.story?.philosophy || "I believe in writing clean code, building inclusive products, and always staying curious. The best solutions come from understanding both technology and humanity."}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Journey Timeline */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 animate-fade-in-up delay-200">
        <button
          onClick={() => toggleSection('journey')}
          className="w-full flex items-center justify-between mb-6"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl p-2">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">My Journey</h3>
          </div>
          {expandedSection === 'journey' ? (
            <ChevronUp className="h-5 w-5 text-gray-400" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-400" />
          )}
        </button>
        
        {expandedSection === 'journey' && (
          <div className="animate-fade-in-up">
            <div className="space-y-6">
              {aboutData?.story?.journey?.map((milestone, index) => (
                <div 
                  key={milestone.year}
                  className={`flex items-start space-x-4 animate-fade-in-right delay-${(index + 1) * 100}`}
                >
                  <div className="flex flex-col items-center">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3 mb-2">
                      <span className="text-2xl">{milestone.emotion}</span>
                    </div>
                    <div className="w-px h-12 bg-gradient-to-b from-purple-500 to-transparent last:hidden"></div>
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="bg-purple-500/20 border border-purple-400/30 text-purple-300 px-3 py-1 rounded-full text-sm font-bold">
                        {milestone.year}
                      </span>
                      <h4 className="text-lg font-bold text-white">{milestone.title}</h4>
                    </div>
                    <p className="text-gray-400 leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              )) || []}
            </div>
          </div>
        )}
      </div>

      {/* Fun Facts */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 animate-fade-in-up delay-300">
        <button
          onClick={() => toggleSection('facts')}
          className="w-full flex items-center justify-between mb-6"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-2">
              <Heart className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Fun Facts</h3>
          </div>
          {expandedSection === 'facts' ? (
            <ChevronUp className="h-5 w-5 text-gray-400" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-400" />
          )}
        </button>
        
        {expandedSection === 'facts' && (
          <div className="animate-fade-in-up">
            <div className="grid grid-cols-1 gap-4">
              {(aboutData?.story?.funFacts || []).slice(0, showAllFacts ? undefined : 3).map((fact, index) => (
                <div 
                  key={index}
                  className={`group bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-400/20 rounded-2xl p-4 hover:from-yellow-500/20 hover:to-orange-500/20 transition-all duration-300 animate-fade-in-up delay-${(index + 1) * 100}`}
                >
                  <p className="text-yellow-200 font-medium group-hover:text-yellow-100 transition-colors duration-300">
                    {fact}
                  </p>
                </div>
              ))}
            </div>
            
            {(aboutData?.story?.funFacts?.length || 0) > 3 && (
              <button
                onClick={() => setShowAllFacts(!showAllFacts)}
                className="w-full mt-4 text-yellow-400 hover:text-yellow-300 font-medium transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                <span>{showAllFacts ? 'Show Less' : 'Show More'}</span>
                {showAllFacts ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border-2 border-purple-400/30 rounded-3xl p-8 text-center animate-fade-in-up delay-400">
        <div className="mb-6">
          <div className="text-6xl mb-4">👋</div>
          <h3 className="text-2xl font-bold text-white mb-2">Let's Connect!</h3>
          <p className="text-purple-200">
            I love meeting new people and discussing exciting projects. Feel free to reach out!
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 flex items-center justify-center space-x-2">
            <span>Say Hello</span>
            <Heart className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
          </button>
          <button className="group border-2 border-purple-400/50 hover:border-purple-400 text-purple-300 hover:text-purple-200 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:bg-purple-500/10 backdrop-blur-sm flex items-center justify-center space-x-2">
            <span>View Resume</span>
            <Sparkles className="h-4 w-4 group-hover:rotate-12 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutIntro;