import React from 'react';
import { Github, Twitter, MessageCircle, Heart, Code, Book, Download, Star } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Pragyan</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              The next-generation JavaScript/TypeScript Telegram client library that solves Pyrogram's limitations with modern ES6+ features, 
              better performance, TypeScript support, and seamless peer ID management.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/pragyan-dev/pragyan"
                className="text-gray-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/pragyan_dev"
                className="text-gray-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://t.me/pragyan_support"
                className="text-gray-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/docs" className="hover:text-white transition-colors flex items-center space-x-1"><Book className="w-4 h-4" /><span>Documentation</span></a></li>
              <li><a href="/api" className="hover:text-white transition-colors flex items-center space-x-1"><Code className="w-4 h-4" /><span>API Reference</span></a></li>
              <li><a href="/examples" className="hover:text-white transition-colors flex items-center space-x-1"><Star className="w-4 h-4" /><span>Examples</span></a></li>
              <li><a href="/installation" className="hover:text-white transition-colors flex items-center space-x-1"><Download className="w-4 h-4" /><span>Installation</span></a></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2">
              <li><a href="/peer-id-solution" className="hover:text-white transition-colors">Peer ID Fix</a></li>
              <li><a href="/migration" className="hover:text-white transition-colors">Pyrogram Migration</a></li>
              <li><a href="/performance" className="hover:text-white transition-colors">Performance</a></li>
              <li><a href="/security" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            Made with <Heart className="w-4 h-4 inline text-red-500" /> by the Pragyan team. 
            © 2025 Pragyan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;