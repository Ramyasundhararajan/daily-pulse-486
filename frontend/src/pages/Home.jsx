import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import IntroSection from '../components/IntroSection';
import Navigation from '../components/Navigation';

const Home = () => {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        // TODO: Connect to the backend API when ready
        // const response = await fetch('http://localhost:8000/api/home');
        // if (!response.ok) {
        //   throw new Error('Failed to fetch home data');
        // }
        // const data = await response.json();
        // setHomeData(data);
        
        // Using mock data for now
        const mockData = {
          user: {
            name: "Alex Rivera",
            tagline: "Full Stack Developer & Creative Innovator",
            bio: "Passionate about building the future with code, design, and endless curiosity. Let's create something amazing together!"
          },
          highlights: {
            dailyLearnings: 127,
            projects: 23,
            skills: 15
          }
        };
        
        setTimeout(() => {
          setHomeData(mockData);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-400 border-t-transparent"></div>
          <p className="text-white text-lg font-medium">Loading your experience...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-xl p-6 max-w-md mx-4">
          <p className="text-red-300 text-center">
            Oops! Something went wrong: {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 overflow-hidden">
      <div className="relative z-10">
        <Header />
        <main>
          <IntroSection userData={homeData?.user} highlights={homeData?.highlights} />
          <Navigation />
        </main>
      </div>
      
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
    </div>
  );
};

export default Home;