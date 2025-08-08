import React, { useState } from 'react';
import { Copy, CheckCircle, Download, Terminal, Package, Zap } from 'lucide-react';

const InstallationPage: React.FC = () => {
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);
  const [selectedPackageManager, setSelectedPackageManager] = useState('npm');

  const packageManagers = [
    { id: 'npm', name: 'npm', command: 'npm install pragyan' },
    { id: 'yarn', name: 'Yarn', command: 'yarn add pragyan' },
    { id: 'pnpm', name: 'pnpm', command: 'pnpm add pragyan' },
    { id: 'bun', name: 'Bun', command: 'bun add pragyan' }
  ];

  const copyToClipboard = (command: string) => {
    navigator.clipboard.writeText(command);
    setCopiedCommand(command);
    setTimeout(() => setCopiedCommand(null), 2000);
  };

  const requirements = [
    { name: 'Node.js', version: '≥ 16.0.0', status: 'required' },
    { name: 'npm/yarn/pnpm/bun', version: 'Latest', status: 'required' },
    { name: 'Telegram API ID/Hash', version: 'From my.telegram.org', status: 'required' }
  ];

  const steps = [
    {
      title: "Install Pragyan",
      description: "Add Pragyan to your project using your preferred package manager",
      code: packageManagers.find(pm => pm.id === selectedPackageManager)?.command || 'npm install pragyan'
    },
    {
      title: "Get API Credentials",
      description: "Obtain your API ID and Hash from my.telegram.org",
      code: `// Visit https://my.telegram.org
// 1. Login with your phone number
// 2. Go to 'API development tools'
// 3. Create a new application
// 4. Copy API ID and API Hash`
    },
    {
      title: "Create Your First Bot",
      description: "Set up a basic bot to test the installation",
      code: `import { Pragyan } from 'pragyan';

const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  botToken: 'your-bot-token' // Get from @BotFather
});

app.onMessage(async (message) => {
  await message.reply('Hello from Pragyan!');
});

app.start().then(() => {
  console.log('🚀 Bot started successfully!');
});`
    },
    {
      title: "Run Your Bot",
      description: "Execute your bot script",
      code: "node bot.js"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Installation
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get started with Pragyan's JavaScript/TypeScript library in minutes. No more Pyrogram headaches!
          </p>
        </div>

        {/* Quick Start Card */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-8 h-8" />
              <h2 className="text-2xl font-bold">Quick Start</h2>
            </div>
            <p className="text-blue-100 mb-6">
              Choose your package manager and get Pragyan's JavaScript library installed instantly
            </p>
            
            {/* Package Manager Selector */}
            <div className="flex flex-wrap gap-2 mb-6">
              {packageManagers.map((pm) => (
                <button
                  key={pm.id}
                  onClick={() => setSelectedPackageManager(pm.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedPackageManager === pm.id
                      ? 'bg-white text-blue-600'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {pm.name}
                </button>
              ))}
            </div>

            {/* Command Display */}
            <div className="bg-black/20 rounded-lg p-4 flex items-center justify-between">
              <code className="text-white text-lg">
                {packageManagers.find(pm => pm.id === selectedPackageManager)?.command}
              </code>
              <button
                onClick={() => copyToClipboard(packageManagers.find(pm => pm.id === selectedPackageManager)?.command || '')}
                className="ml-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg transition-colors"
              >
                {copiedCommand === packageManagers.find(pm => pm.id === selectedPackageManager)?.command ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Requirements */}
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Requirements</h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {requirements.map((req, index) => (
              <div key={index} className={`flex items-center justify-between p-6 ${index !== requirements.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div>
                  <h3 className="font-semibold text-gray-900">{req.name}</h3>
                  <p className="text-gray-600">{req.version}</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step-by-Step Installation */}
        <div className="max-w-6xl mx-auto mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Step-by-Step Guide</h2>
          
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex">
                {/* Step Number */}
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-6">
                  {index + 1}
                </div>
                
                {/* Step Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  
                  {/* Code Block */}
                  <div className="bg-gray-900 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2 bg-gray-800">
                      <div className="flex items-center space-x-2">
                        <Terminal className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-400">Terminal</span>
                      </div>
                      <button
                        onClick={() => copyToClipboard(step.code)}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {copiedCommand === step.code ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-white text-sm overflow-x-auto">
                      <code>{step.code}</code>
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Migration from Pyrogram */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-8">
            <div className="flex items-center space-x-3 mb-4">
              <Package className="w-8 h-8 text-yellow-600" />
              <h2 className="text-2xl font-bold text-gray-900">Migrating from Pyrogram?</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Pragyan is designed to be mostly compatible with Pyrogram APIs. Most of your existing code will work with minimal changes!
            </p>
            
            <div className="bg-white rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Simple Migration Steps:</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-600">
                <li>Uninstall Pyrogram: <code className="bg-gray-100 px-2 py-1 rounded">npm uninstall pyrogram</code></li>
                <li>Install Pragyan: <code className="bg-gray-100 px-2 py-1 rounded">npm install pragyan</code></li>
                <li>Update imports: <code className="bg-gray-100 px-2 py-1 rounded">import {'{'} Pragyan {'}'} from 'pragyan'</code></li>
                <li>Enjoy bug-free operation! ✨</li>
              </ol>
            </div>
            
            <div className="text-center">
              <a
                href="/docs/migration"
                className="inline-flex items-center space-x-2 bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors"
              >
                <span>Detailed Migration Guide</span>
              </a>
            </div>
          </div>
        </div>

        {/* Troubleshooting */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Common Issues</h2>
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-2">Installation fails with permission errors</h3>
              <p className="text-gray-600 mb-3">Try using sudo (Linux/Mac) or run as administrator (Windows):</p>
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">sudo npm install -g pragyan</code>
            </div>
            
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-2">Module not found error</h3>
              <p className="text-gray-600 mb-3">Make sure you're in the correct directory and have installed the package:</p>
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">ls node_modules | grep pragyan</code>
            </div>
            
            <div className="p-6">
              <h3 className="font-semibold text-gray-900 mb-2">API credentials not working</h3>
              <p className="text-gray-600">
                Ensure your API ID and Hash are correct and that you've created them for the right application type on{' '}
                <a href="https://my.telegram.org" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                  my.telegram.org
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="max-w-4xl mx-auto mt-12 text-center">
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-8">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">You're All Set! 🎉</h3>
            <p className="text-gray-600 mb-6">
              Pragyan is installed and ready to use. Start building amazing Telegram applications without the usual Pyrogram headaches!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href="/docs"
                className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                <span>Read Documentation</span>
              </a>
              <a
                href="/examples"
                className="flex items-center space-x-2 border-2 border-green-600 text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition-colors"
              >
                <span>View Examples</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstallationPage;