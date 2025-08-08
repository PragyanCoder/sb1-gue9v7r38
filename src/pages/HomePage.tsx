import React from 'react';
import { ArrowRight, Zap, Shield, Code, CheckCircle, Github, Download, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: "Peer ID Resolution Fixed",
      description: "Completely resolved Pyrogram's peer ID errors with intelligent caching and automatic resolution mechanisms."
    },
    {
      icon: Shield,
      title: "Enhanced Security",
      description: "Advanced authentication system with built-in rate limiting and secure session management."
    },
    {
      icon: Code,
      title: "Modern JavaScript API",
      description: "Clean, intuitive JavaScript/TypeScript API design with ES6+ features, async/await patterns, and comprehensive error handling."
    }
  ];

  const pyrogramIssues = [
    {
      issue: "Peer ID Resolution Errors",
      status: "Fixed",
      description: "Pyrogram frequently fails to resolve peer IDs, causing crashes. Pragyan implements intelligent peer caching."
    },
    {
      issue: "Memory Leaks in Long Sessions",
      status: "Fixed", 
      description: "Pyrogram accumulates memory over time. Pragyan uses efficient memory management and cleanup."
    },
    {
      issue: "Rate Limiting Issues",
      status: "Fixed",
      description: "Pyrogram doesn't handle Telegram's rate limits well. Pragyan has adaptive rate limiting built-in."
    },
    {
      issue: "Outdated Dependencies",
      status: "Fixed",
      description: "Pyrogram uses older Python patterns. Pragyan is built with cutting-edge JavaScript/TypeScript and modern ES6+ standards."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Zap className="w-4 h-4" />
              <span>Solving Pyrogram's Issues</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              The Next-Gen JavaScript
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Telegram Library
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Pragyan is the advanced JavaScript/TypeScript Telegram client library that completely fixes Pyrogram's critical issues. 
              Built with modern ES6+ JavaScript and TypeScript, featuring automatic peer ID resolution, memory optimization, 
              and enhanced security.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/installation"
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <Download className="w-5 h-5" />
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link
                to="/docs"
                className="flex items-center space-x-2 bg-white text-gray-700 px-8 py-4 rounded-lg font-semibold border-2 border-gray-200 hover:border-gray-300 transition-all duration-200 transform hover:scale-105"
              >
                <BookOpen className="w-5 h-5" />
                <span>Documentation</span>
              </Link>
            </div>

            <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>No Peer ID Errors</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Memory Optimized</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Modern JavaScript/TypeScript</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Pragyan?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built to solve the real-world problems developers face with Pyrogram
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white p-8 rounded-2xl border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pyrogram Issues Fixed */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pyrogram Issues We've Solved
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every major problem that plagued Pyrogram has been addressed in Pragyan
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {pyrogramIssues.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 p-6 mb-4 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{item.issue}</h3>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {item.status}
                      </span>
                    </div>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/peer-id-solution"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
            >
              <span>Learn About Our Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple JavaScript. Powerful Features. Reliable Performance.
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started with Pragyan's JavaScript API in minutes, not hours
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-900 rounded-lg p-8 text-white">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-400">bot.js - Pure JavaScript</span>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
              <pre className="text-sm overflow-x-auto">
{`import { Pragyan } from 'pragyan';

const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  botToken: 'your-bot-token'
});

// Automatic peer ID resolution - no more errors!
app.on('message', async (message) => {
  // Send reply without worrying about peer resolution
  await message.reply('Hello from Pragyan!');
});

// Start the client with built-in error handling
app.start().then(() => {
  console.log('Pragyan client started successfully!');
});`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Upgrade from Pyrogram?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of developers who have already made the switch to Pragyan
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/installation"
                className="flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105"
              >
                <Download className="w-5 h-5" />
                <span>Install Pragyan</span>
              </Link>
              
              <a
                href="https://github.com/pragyan-dev/pragyan"
                className="flex items-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200 transform hover:scale-105"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-5 h-5" />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;