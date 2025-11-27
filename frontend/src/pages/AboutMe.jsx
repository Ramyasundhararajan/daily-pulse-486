import React, { useState, useEffect } from 'react';
import AboutIntro from '../components/AboutIntro';
import ProfileImage from '../components/ProfileImage';
import ContactLinks from '../components/ContactLinks';
import { User, Sparkles, Heart, ArrowDown } from 'lucide-react';

const AboutMe = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    fetchAboutData();
    
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchAboutData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // TODO: Connect to the backend API when ready
      // const response = await fetch('http://localhost:8000/api/about');
      // if (!response.ok) {
      //   throw new Error('Failed to fetch about data');
      // }
      // const data = await response.json();
      // setAboutData(data);
      
      // Using mock data for now
      const mockData = {
        profile: {
          name: "Alex Rivera",
          title: "Full-Stack Developer & AI Enthusiast",
          tagline: "Building the future, one line of code at a time ⚡",
          location: "San Francisco, CA",
          age: 24,
          pronouns: "they/them",
          profileImage: "/api/placeholder/400/400",
          backgroundImage: "/api/placeholder/1200/800"
        },
        story: {
          intro: "Hey there! I'm Alex, a passionate developer who believes technology can make the world a better place. My journey started with curiosity and evolved into a mission to create innovative solutions.",
          journey: [
            {
              year: "2019",
              title: "Started Coding",
              description: "Discovered programming through a random YouTube video and fell in love with creating digital solutions.",
              emotion: "🤩"
            },
            {
              year: "2020",
              title: "First Internship",
              description: "Landed my first tech internship and realized this was more than just a hobby - it was my calling.",
              emotion: "🚀"
            },
            {
              year: "2021",
              title: "College & Open Source",
              description: "Started contributing to open source projects while studying Computer Science. Made lifelong friends in the community.",
              emotion: "🌟"
            },
            {
              year: "2022",
              title: "AI Deep Dive",
              description: "Got fascinated by machine learning and AI. Spent countless nights learning TensorFlow and building ML models.",
              emotion: "🧠"
            },
            {
              year: "2023",
              title: "Full-Stack Journey",
              description: "Expanded into full-stack development, building end-to-end applications that solve real-world problems.",
              emotion: "⚡"
            },
            {
              year: "2024",
              title: "Present Day",
              description: "Currently working on exciting projects that blend AI with web technologies. Always learning, always growing.",
              emotion: "🔥"
            }
          ],
          philosophy: "I believe in writing clean code, building inclusive products, and always staying curious. The best solutions come from understanding both technology and humanity.",
          funFacts: [
            "I debug with rubber ducks 🦆",
            "Coffee is my programming fuel ☕",
            "I've contributed to 50+ open source projects 🌟",
            "Love teaching others to code 👩‍🏫",
            "Dream of building AI that helps everyone 🤖"
          ]
        },
        values: [
          {
            icon: "🌍",
            title: "Impact First",
            description: "Every line of code should make someone's life better"
          },
          {
            icon: "🤝",
            title: "Inclusive Tech",
            description: "Technology should be accessible and welcoming to everyone"
          },
          {
            icon: "📚",
            title: "Continuous Learning",
            description: "There's always something new to discover and master"
          },
          {
            icon: "⚡",
            title: "Innovation",
            description: "Push boundaries and challenge the status quo"
          }
        ],
        stats: {
          projectsCompleted: 47,
          coffeeCupsConsumed: 2847,
          linesOfCode: 125000,
          collaborators: 89
        }
      };
      
      setTimeout(() => {
        setAboutData(mockData);
        setLoading(false);
      }, 1500);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="flex flex-col items-center space-y-6">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-purple-400 border-t-transparent"></div>
              <div className="absolute inset-0 rounded-full bg-purple-400/20 blur-xl animate-pulse"></div>
            </div>
            <div className="text-center">
              <p className="text-white text-xl font-semibold mb-2">Getting to Know Me...</p>
              <p className="text-gray-400">Loading my story and adventures 🚀</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center">
        <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-2xl p-8 max-w-md mx-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-8 w-8 text-red-400" />
            </div>
            <p className="text-red-300 text-lg font-semibold mb-2">Oops! Story Loading Failed</p>
            <p className="text-red-400 mb-6">{error}</p>
            <button 
              onClick={fetchAboutData}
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-12">
        {/* Parallax Background */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-indigo-900/50 via-purple-900/50 to-pink-900/50"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        ></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-full px-4 py-2 mb-6 animate-fade-in-up">
              <Heart className="h-4 w-4 text-pink-400 animate-pulse" />
              <span className="text-sm font-medium text-purple-300">Get to Know Me</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 animate-fade-in-up delay-100">
              <span className="block bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-4">
                Hey, I'm
              </span>
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                {aboutData?.profile?.name || 'Alex Rivera'}
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-300 font-semibold mb-4 animate-fade-in-up delay-200">
              {aboutData?.profile?.title || 'Full-Stack Developer & AI Enthusiast'}
            </p>
            
            <p className="text-xl text-gray-400 mb-8 animate-fade-in-up delay-300">
              {aboutData?.profile?.tagline || 'Building the future, one line of code at a time ⚡'}
            </p>

            {/* Scroll Indicator */}
            <div className="animate-bounce animate-fade-in-up delay-500">
              <ArrowDown className="h-8 w-8 text-purple-400 mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Profile Section */}
        <section className="px-6 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <AboutIntro aboutData={aboutData} />
              </div>
              <div className="order-1 lg:order-2">
                <ProfileImage profileData={aboutData?.profile} />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="px-6 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-cyan-500/20 backdrop-blur-sm border border-cyan-400/30 rounded-full px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4 text-cyan-400 animate-pulse" />
                <span className="text-sm font-medium text-cyan-300">Core Values</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  What Drives Me
                </span>
              </h2>
              
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                These principles guide every decision I make and every line of code I write
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {aboutData?.values?.map((value, index) => (
                <div 
                  key={index}
                  className={`group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 transition-all duration-500 transform hover:scale-105 animate-fade-in-up delay-${(index + 1) * 100}`}
                >
                  <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="px-6 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-400/30 rounded-3xl p-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    By the Numbers
                  </span>
                </h2>
                <p className="text-gray-400">Some fun stats about my journey so far</p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    {aboutData?.stats?.projectsCompleted || 47}
                  </div>
                  <p className="text-gray-400 font-medium">Projects Completed</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    {aboutData?.stats?.coffeeCupsConsumed?.toLocaleString() || '2,847'}
                  </div>
                  <p className="text-gray-400 font-medium">Coffee Cups ☕</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                    {aboutData?.stats?.linesOfCode?.toLocaleString() || '125k+'}
                  </div>
                  <p className="text-gray-400 font-medium">Lines of Code</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-black bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">
                    {aboutData?.stats?.collaborators || 89}
                  </div>
                  <p className="text-gray-400 font-medium">Collaborators</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <ContactLinks aboutData={aboutData} />
          </div>
        </section>
      </div>
      
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
    </div>
  );
};

export default AboutMe;