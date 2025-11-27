import React, { useState } from 'react';
import { Mail, Github, Linkedin, Twitter, Instagram, Globe, MessageCircle, Copy, Check, ExternalLink, Sparkles, Heart } from 'lucide-react';

const ContactLinks = ({ aboutData }) => {
  const [copiedText, setCopiedText] = useState('');
  const [hoveredLink, setHoveredLink] = useState(null);

  const contactLinks = [
    {
      id: 'email',
      name: 'Email',
      value: 'alex@example.com',
      href: 'mailto:alex@example.com',
      icon: Mail,
      color: 'from-red-500 to-rose-500',
      description: 'Drop me a line anytime',
      copyable: true
    },
    {
      id: 'github',
      name: 'GitHub',
      value: '@alexrivera',
      href: 'https://github.com/alexrivera',
      icon: Github,
      color: 'from-gray-600 to-gray-800',
      description: 'Check out my code',
      copyable: false
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      value: 'Alex Rivera',
      href: 'https://linkedin.com/in/alexrivera',
      icon: Linkedin,
      color: 'from-blue-600 to-blue-800',
      description: 'Professional network',
      copyable: false
    },
    {
      id: 'twitter',
      name: 'Twitter',
      value: '@alex_codes',
      href: 'https://twitter.com/alex_codes',
      icon: Twitter,
      color: 'from-sky-400 to-sky-600',
      description: 'Tech thoughts & updates',
      copyable: false
    },
    {
      id: 'portfolio',
      name: 'Portfolio',
      value: 'alex.dev',
      href: 'https://alex.dev',
      icon: Globe,
      color: 'from-purple-500 to-indigo-600',
      description: 'My digital home',
      copyable: false
    },
    {
      id: 'discord',
      name: 'Discord',
      value: 'alex#1234',
      href: 'https://discord.com',
      icon: MessageCircle,
      color: 'from-indigo-500 to-purple-600',
      description: 'Let\'s chat & game',
      copyable: true
    }
  ];

  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(id);
      setTimeout(() => setCopiedText(''), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleLinkClick = (link, e) => {
    if (link.copyable && e.ctrlKey) {
      e.preventDefault();
      handleCopy(link.value, link.id);
    }
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-400/30 rounded-full px-4 py-2 mb-6">
          <Heart className="h-4 w-4 text-pink-400 animate-pulse" />
          <span className="text-sm font-medium text-purple-300">Let's Connect</span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Get In Touch
          </span>
        </h2>
        
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
          I'm always excited to connect with fellow developers, creators, and innovators. 
          Whether you want to collaborate, chat about tech, or just say hi! 👋
        </p>
      </div>

      {/* Contact Links Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contactLinks.map((link, index) => {
          const IconComponent = link.icon;
          const isHovered = hoveredLink === link.id;
          const isCopied = copiedText === link.id;
          
          return (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleLinkClick(link, e)}
              onMouseEnter={() => setHoveredLink(link.id)}
              onMouseLeave={() => setHoveredLink(null)}
              className={`group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up delay-${(index + 1) * 100}`}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${link.color}/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`bg-gradient-to-r ${link.color} rounded-2xl p-4 w-fit mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                
                {/* Title and Value */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                  {link.name}
                </h3>
                
                <p className="text-gray-400 mb-3">{link.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">{link.value}</span>
                  
                  {/* Action Icons */}
                  <div className="flex items-center space-x-2">
                    {link.copyable && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleCopy(link.value, link.id);
                        }}
                        className="group/btn p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300"
                        title="Copy to clipboard"
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4 text-gray-400 group-hover/btn:text-white transition-colors duration-300" />
                        )}
                      </button>
                    )}
                    <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Copy Success Indicator */}
              {isCopied && (
                <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-bounce">
                  Copied!
                </div>
              )}
            </a>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-400/30 rounded-3xl p-8">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">Quick Actions</h3>
          <p className="text-purple-200">Ready to start a conversation?</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:alex@example.com?subject=Let's work together!"
            className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 flex items-center justify-center space-x-2"
          >
            <Mail className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
            <span>Send Email</span>
          </a>
          
          <a
            href="https://calendly.com/alexrivera"
            target="_blank"
            rel="noopener noreferrer"
            className="group border-2 border-purple-400/50 hover:border-purple-400 text-purple-300 hover:text-purple-200 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-purple-500/10 backdrop-blur-sm flex items-center justify-center space-x-2"
          >
            <span>Schedule Call</span>
            <ExternalLink className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
          </a>
        </div>
      </div>

      {/* Social Proof */}
      <div className="text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Sparkles className="h-5 w-5 text-yellow-400" />
          <span className="text-white font-semibold">Available for new opportunities</span>
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">24h</div>
            <p className="text-gray-400 text-sm">Response Time</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">100%</div>
            <p className="text-gray-400 text-sm">Satisfaction Rate</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">50+</div>
            <p className="text-gray-400 text-sm">Happy Collaborators</p>
          </div>
        </div>
      </div>

      {/* Fun Interaction Note */}
      <div className="text-center">
        <p className="text-gray-500 text-sm">
          💡 Pro tip: Hold <kbd className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">Ctrl</kbd> 
          while clicking copyable links to copy them directly!
        </p>
      </div>
    </div>
  );
};

export default ContactLinks;