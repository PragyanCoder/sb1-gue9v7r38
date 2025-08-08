import React from 'react';
import { BookOpen, ArrowRight, Code, Zap, Shield, FileText, Settings, Users, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const DocsPage: React.FC = () => {
  const sections = [
    {
      title: "Getting Started",
      description: "Quick setup and basic usage",
      icon: BookOpen,
      items: [
        { title: "Installation", href: "/installation" },
        { title: "Quick Start", href: "/docs/quick-start" },
        { title: "Authentication", href: "/docs/authentication" },
        { title: "Configuration", href: "/docs/configuration" }
      ]
    },
    {
      title: "Core Features",
      description: "Essential Pragyan functionality",
      icon: Code,
      items: [
        { title: "Client Setup", href: "/docs/client" },
        { title: "Message Handling", href: "/docs/message-handling" },
        { title: "File Operations", href: "/docs/file-operations" },
        { title: "User Management", href: "/docs/user-management" },
        { title: "Chat Operations", href: "/docs/chat-operations" },
        { title: "Inline Keyboards", href: "/docs/inline-keyboards" }
      ]
    },
    {
      title: "Advanced Topics",
      description: "Power user features and optimization",
      icon: Zap,
      items: [
        { title: "Peer ID Resolution", href: "/peer-id-solution" },
        { title: "Performance Optimization", href: "/docs/performance-optimization" },
        { title: "Error Handling", href: "/docs/error-handling" },
        { title: "Middleware System", href: "/docs/middleware" },
        { title: "Plugin Development", href: "/docs/plugins" },
        { title: "Custom Handlers", href: "/docs/custom-handlers" }
      ]
    },
    {
      title: "Security",
      description: "Best practices and security features",
      icon: Shield,
      items: [
        { title: "Security Best Practices", href: "/docs/security-best-practices" },
        { title: "Rate Limiting", href: "/docs/rate-limiting" },
        { title: "Session Management", href: "/docs/sessions" },
        { title: "Data Privacy", href: "/docs/data-privacy" },
        { title: "Encryption", href: "/docs/encryption" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Documentation
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about building with Pragyan's JavaScript/TypeScript API
          </p>
        </div>

        {/* Quick Start Card */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Quick Start Guide</h2>
            <p className="text-blue-100 mb-6">
              Get up and running with Pragyan's JavaScript API in under 5 minutes. No more peer ID headaches!
            </p>
            <div className="bg-black/20 rounded-lg p-4 mb-6">
              <pre className="text-sm overflow-x-auto">
{`npm install pragyan
# or
yarn add pragyan

# Start coding immediately with JavaScript/TypeScript
import { Pragyan } from 'pragyan';
const app = new Pragyan(config);`}
              </pre>
            </div>
            <Link
              to="/installation"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <span>Full Installation Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Documentation Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{section.title}</h3>
                    <p className="text-gray-600 text-sm">{section.description}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <Link
                      key={itemIndex}
                      to={item.href}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <span className="text-gray-700 group-hover:text-gray-900">{item.title}</span>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Migration Guide */}
        <div className="mt-12 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Migrating from Pyrogram?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our migration guide makes it easy to switch from Pyrogram to Pragyan with minimal code changes.
              Most APIs are compatible, but you get all the bug fixes and improvements.
            </p>
            <Link
              to="/docs/migration"
              className="inline-flex items-center space-x-2 bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors"
            >
              <span>Migration Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Help?</h3>
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for? Our community is here to help.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="https://github.com/pragyan-dev/pragyan/issues"
              className="flex items-center space-x-2 bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub Issues</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://t.me/pragyan_support"
              className="flex items-center space-x-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:border-gray-400 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Telegram Support</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocsPage;