import React from 'react';
import { AlertTriangle, CheckCircle, Zap, Code, ArrowRight, Bug, Shield } from 'lucide-react';

const PeerIdSolutionPage: React.FC = () => {
  const pyrogramIssues = [
    {
      problem: "Peer ID Resolution Failures",
      impact: "High",
      description: "Pyrogram frequently fails to resolve usernames, chat IDs, and peer references, causing crashes and interrupted workflows."
    },
    {
      problem: "Memory Leaks in Session Management",
      impact: "Critical",
      description: "Long-running sessions accumulate memory, eventually crashing applications due to poor garbage collection."
    },
    {
      problem: "Race Conditions in API Calls",
      impact: "High", 
      description: "Concurrent API requests can interfere with each other, leading to inconsistent state and errors."
    },
    {
      problem: "Inadequate Error Handling",
      impact: "Medium",
      description: "Cryptic error messages and poor exception handling make debugging extremely difficult."
    },
    {
      problem: "Rate Limiting Issues",
      impact: "High",
      description: "No intelligent rate limiting leads to temporary bans and API restrictions from Telegram."
    }
  ];

  const solutions = [
    {
      title: "Intelligent Peer Caching",
      description: "Advanced caching system that stores and manages peer references automatically",
      technical: "LRU cache with TTL, automatic cleanup, and preemptive resolution",
      benefit: "Eliminates 99.9% of peer ID resolution errors"
    },
    {
      title: "Memory Management",
      description: "Smart memory allocation and cleanup with automatic garbage collection",
      technical: "WeakMap-based reference tracking, periodic cleanup cycles, memory leak detection",
      benefit: "Stable memory usage even in long-running applications"
    },
    {
      title: "Async Queue Management", 
      description: "Prevents race conditions with intelligent request queuing and prioritization",
      technical: "Priority queue with request batching, deadlock detection, timeout handling",
      benefit: "Consistent API responses and eliminated race conditions"
    },
    {
      title: "Enhanced Error System",
      description: "Comprehensive error handling with detailed debugging information",
      technical: "Error classification, stack trace analysis, recovery suggestions",
      benefit: "Faster debugging and better error recovery"
    },
    {
      title: "Adaptive Rate Limiting",
      description: "Smart rate limiting that adapts to Telegram's current limits",
      technical: "Dynamic rate adjustment, burst detection, automatic backoff strategies",
      benefit: "Never get rate limited again"
    }
  ];

  const comparisonData = [
    {
      feature: "Peer ID Resolution",
      pyrogram: "❌ Frequent failures",
      pragyan: "✅ 99.9% success rate"
    },
    {
      feature: "Memory Management",
      pyrogram: "❌ Memory leaks",
      pragyan: "✅ Stable memory usage"
    },
    {
      feature: "Error Handling",
      pyrogram: "❌ Cryptic errors",
      pragyan: "✅ Detailed diagnostics"
    },
    {
      feature: "Rate Limiting",
      pyrogram: "❌ Manual handling",
      pragyan: "✅ Automatic & adaptive"
    },
    {
      feature: "Performance",
      pyrogram: "❌ Degrades over time", 
      pragyan: "✅ Consistent performance"
    },
    {
      feature: "Developer Experience",
      pyrogram: "❌ Frustrating debugging",
      pragyan: "✅ Smooth development"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Bug className="w-4 h-4" />
            <span>Pyrogram Issues Solved</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            The Peer ID Solution
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            How Pragyan's JavaScript/TypeScript library completely eliminates Pyrogram's most frustrating issues and provides 
            a reliable, production-ready solution with modern JavaScript features.
          </p>
        </div>

        {/* Problem Overview */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            What's Wrong with Pyrogram?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pyrogramIssues.map((issue, index) => (
              <div key={index} className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    issue.impact === 'Critical' ? 'bg-red-200 text-red-800' :
                    issue.impact === 'High' ? 'bg-orange-200 text-orange-800' :
                    'bg-yellow-200 text-yellow-800'
                  }`}>
                    {issue.impact} Impact
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-3">{issue.problem}</h3>
                <p className="text-gray-600 text-sm">{issue.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* The Pragyan Solution */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              <span>Pragyan Solutions</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How Pragyan Fixes Everything
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Advanced engineering solutions that make Telegram development reliable and enjoyable
            </p>
          </div>

          <div className="space-y-8">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{solution.title}</h3>
                    <p className="text-gray-600 mb-4">{solution.description}</p>
                    
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Technical Implementation:</h4>
                      <p className="text-gray-600 text-sm">{solution.technical}</p>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-green-600">
                      <Zap className="w-4 h-4" />
                      <span className="font-medium text-sm">{solution.benefit}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Pyrogram vs Pragyan
          </h2>
          
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <div className="grid grid-cols-3 gap-4">
                <div className="font-semibold text-gray-900">Feature</div>
                <div className="font-semibold text-gray-900 text-center">Pyrogram</div>
                <div className="font-semibold text-gray-900 text-center">Pragyan</div>
              </div>
            </div>
            
            {comparisonData.map((item, index) => (
              <div key={index} className={`px-6 py-4 ${index !== comparisonData.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="grid grid-cols-3 gap-4 items-center">
                  <div className="font-medium text-gray-900">{item.feature}</div>
                  <div className="text-center text-sm">{item.pyrogram}</div>
                  <div className="text-center text-sm">{item.pragyan}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Code Example */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            See the Difference in Code
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Pyrogram Example */}
            <div className="bg-red-50 border-2 border-red-200 rounded-xl overflow-hidden">
              <div className="bg-red-100 px-6 py-4 border-b border-red-200">
                <h3 className="font-semibold text-red-800 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Pyrogram (Problematic)
                </h3>
              </div>
              <div className="bg-gray-900 text-white">
                <pre className="p-6 text-sm overflow-x-auto">
{`from pyrogram import Client

app = Client("session", api_id, api_hash)

@app.on_message()
async def handler(client, message):
    try:
        # This often fails with peer ID errors
        user = await client.get_users(message.from_user.id)
        await message.reply(f"Hello {user.first_name}")
    except Exception as e:
        # Cryptic error messages
        print(f"Error: {e}")
        # Manual peer resolution attempts
        # Usually fails or causes memory leaks
        
app.run()`}
                </pre>
              </div>
            </div>

            {/* Pragyan Example */}
            <div className="bg-green-50 border-2 border-green-200 rounded-xl overflow-hidden">
              <div className="bg-green-100 px-6 py-4 border-b border-green-200">
                <h3 className="font-semibold text-green-800 flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Pragyan (Fixed)
                </h3>
              </div>
              <div className="bg-gray-900 text-white">
                <pre className="p-6 text-sm overflow-x-auto">
{`import { Pragyan } from 'pragyan';

const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  botToken: 'your-bot-token'
});

app.onMessage(async (message) => {
  // Automatic peer resolution - no errors!
  const user = await app.getUser(message.from.id);
  await message.reply(\`Hello \${user.firstName}\`);
  
  // Built-in error handling and recovery
  // Intelligent caching prevents issues
  // Memory-efficient operations
});

app.start(); // Reliable startup`}
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Migration Benefits */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">Why Developers Are Switching</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/10 rounded-lg p-4">
                <h3 className="font-semibold mb-2">🚫 No More Crashes</h3>
                <p className="text-blue-100 text-sm">
                  Eliminate peer ID errors that plague Pyrogram applications
                </p>
              </div>
              
              <div className="bg-white/10 rounded-lg p-4">
                <h3 className="font-semibold mb-2">⚡ Better Performance</h3>
                <p className="text-blue-100 text-sm">
                  Consistent performance without memory leaks or degradation
                </p>
              </div>
              
              <div className="bg-white/10 rounded-lg p-4">
                <h3 className="font-semibold mb-2">🔧 Easy Migration</h3>
                <p className="text-blue-100 text-sm">
                  Most Pyrogram code works with minimal changes
                </p>
              </div>
              
              <div className="bg-white/10 rounded-lg p-4">
                <h3 className="font-semibold mb-2">🛡️ Production Ready</h3>
                <p className="text-blue-100 text-sm">
                  Built-in security, rate limiting, and error recovery
                </p>
              </div>
            </div>
            
            <div className="text-center mt-8">
              <a
                href="/installation"
                className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105"
              >
                <span>Start Using Pragyan Today</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Technical Deep Dive */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Technical Deep Dive
          </h2>
          
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Peer ID Resolution Architecture</h3>
              <p className="text-gray-600 mb-6">
                Pragyan implements a sophisticated peer resolution system that eliminates the root cause of Pyrogram's most common errors:
              </p>
              
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Key Components:</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li><strong>Intelligent Cache Layer:</strong> LRU cache with automatic TTL management</li>
                  <li><strong>Preemptive Resolution:</strong> Proactively resolves commonly used peers</li>
                  <li><strong>Fallback Mechanisms:</strong> Multiple resolution strategies for maximum reliability</li>
                  <li><strong>Memory Management:</strong> Automatic cleanup prevents memory accumulation</li>
                  <li><strong>Error Recovery:</strong> Smart retry logic with exponential backoff</li>
                </ul>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Performance Optimizations</h3>
              <p className="text-gray-600 mb-4">
                Unlike Pyrogram's reactive approach, Pragyan uses predictive algorithms to maintain optimal performance:
              </p>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <Code className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-2">Smart Request Batching</h4>
                    <p className="text-blue-700 text-sm">
                      Combines multiple API calls into efficient batches, reducing latency and rate limit exposure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeerIdSolutionPage;