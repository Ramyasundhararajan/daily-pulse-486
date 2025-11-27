import React, { useState, useEffect } from 'react';
import { Camera, Sparkles, Zap, Heart, Star } from 'lucide-react';

const ProfileImage = ({ profileData }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [floatingElements, setFloatingElements] = useState([]);

  useEffect(() => {
    // Generate floating elements
    const elements = [];
    for (let i = 0; i < 8; i++) {
      elements.push({
        id: i,
        icon: [Sparkles, Zap, Heart, Star][Math.floor(Math.random() * 4)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2
      });
    }
    setFloatingElements(elements);
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      {/* Main Profile Container */}
      <div 
        className="relative group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Outer Glow Ring */}
        <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500 animate-pulse"></div>
        
        {/* Rotating Border */}
        <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 via-pink-500 via-cyan-500 to-purple-500 rounded-full animate-spin-slow opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Profile Image Container */}
        <div className="relative w-80 h-80 rounded-full overflow-hidden bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 p-2">
          {/* Inner Border */}
          <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 relative">
            {/* Profile Image */}
            <img 
              src={profileData?.profileImage || "/api/placeholder/400/400"}
              alt={profileData?.name || "Profile"}
              className={`w-full h-full object-cover transition-all duration-700 transform group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                e.target.style.display = 'none';
                setImageLoaded(true);
              }}
            />
            
            {/* Fallback Avatar */}
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600">
                <div className="text-6xl font-bold text-white">
                  {(profileData?.name || 'Alex Rivera').charAt(0)}
                </div>
              </div>
            )}
            
            {/* Overlay Effects */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Shimmer Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 opacity-0 group-hover:opacity-100"></div>
          </div>
        </div>

        {/* Camera Icon */}
        <div className="absolute bottom-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <Camera className="h-5 w-5 text-white" />
        </div>

        {/* Status Indicator */}
        <div className="absolute top-4 right-4 flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
          <span className="bg-black/50 backdrop-blur-sm text-green-300 text-xs font-medium px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Available for work
          </span>
        </div>
      </div>

      {/* Floating Elements */}
      {floatingElements.map((element) => {
        const IconComponent = element.icon;
        return (
          <div
            key={element.id}
            className={`absolute pointer-events-none opacity-0 ${isHovered ? 'animate-float-up' : ''}`}
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              animationDelay: `${element.delay}s`,
              animationDuration: `${element.duration}s`
            }}
          >
            <IconComponent className="h-6 w-6 text-purple-400" />
          </div>
        );
      })}

      {/* Decorative Rings */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={`absolute inset-0 rounded-full border border-purple-500/20 animate-ping opacity-20`}
            style={{
              animationDelay: `${i * 0.5}s`,
              animationDuration: '3s',
              transform: `scale(${1 + i * 0.1})`
            }}
          ></div>
        ))}
      </div>

      {/* Profile Stats Floating Cards */}
      <div className={`absolute -left-8 top-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 transform transition-all duration-500 ${isHovered ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-400">5+</div>
          <div className="text-xs text-gray-400">Years Coding</div>
        </div>
      </div>
      
      <div className={`absolute -right-8 top-20 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 transform transition-all duration-700 ${isHovered ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}`}>
        <div className="text-center">
          <div className="text-2xl font-bold text-pink-400">50+</div>
          <div className="text-xs text-gray-400">Projects</div>
        </div>
      </div>
      
      <div className={`absolute -left-12 bottom-20 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 transform transition-all duration-900 ${isHovered ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>
        <div className="text-center">
          <div className="text-2xl font-bold text-cyan-400">∞</div>
          <div className="text-xs text-gray-400">Curiosity</div>
        </div>
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-pink-500/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 -left-8 w-20 h-20 bg-cyan-500/10 rounded-full blur-2xl animate-pulse delay-2000"></div>

      {/* Name Badge */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-400/30 rounded-2xl px-6 py-3">
          <div className="text-center">
            <h3 className="text-white font-bold text-lg">
              {profileData?.name || 'Alex Rivera'}
            </h3>
            <p className="text-purple-300 text-sm">
              {profileData?.title || 'Full-Stack Developer'}
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes float-up {
          0% {
            opacity: 0;
            transform: translateY(0px) scale(0.8);
          }
          50% {
            opacity: 1;
            transform: translateY(-20px) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-40px) scale(0.8);
          }
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .animate-float-up {
          animation: float-up 3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ProfileImage;