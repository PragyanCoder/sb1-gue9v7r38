import React from 'react';
import { ArrowRight, Play, CheckCircle, Code, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

const QuickStartPage: React.FC = () => {
  const steps = [
    {
      title: "Install Pragyan",
      description: "Add Pragyan to your project using npm, yarn, or pnpm",
      code: `npm install pragyan
# or
yarn add pragyan
# or
pnpm add pragyan`
    },
    {
      title: "Get API Credentials",
      description: "Obtain your API credentials from my.telegram.org",
      code: `// 1. Go to https://my.telegram.org
// 2. Login with your phone number
// 3. Go to 'API development tools'
// 4. Create a new application
// 5. Copy your API ID and API Hash`
    },
    {
      title: "Create Your First Bot",
      description: "Set up a basic bot in just a few lines of code",
      code: `import { Pragyan } from 'pragyan';

const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  botToken: 'your-bot-token' // Get from @BotFather
});

// Handle messages - no peer ID errors!
app.onMessage(async (message) => {
  if (message.text === '/start') {
    await message.reply('🚀 Welcome to Pragyan!');
  } else {
    await message.reply(\`You said: \${message.text}\`);
  }
});

// Start the bot
app.start().then(() => {
  console.log('✅ Bot started successfully!');
});`
    },
    {
      title: "Advanced Features",
      description: "Add inline keyboards and file handling",
      code: `import { Pragyan, InlineKeyboard } from 'pragyan';

const app = new Pragyan(config);

// Inline keyboard example
app.onMessage(async (message) => {
  if (message.text === '/menu') {
    const keyboard = new InlineKeyboard()
      .button('Option 1', 'opt_1')
      .button('Option 2', 'opt_2')
      .row()
      .button('Settings ⚙️', 'settings');
    
    await message.reply('Choose an option:', {
      replyMarkup: keyboard
    });
  }
});

// Handle button clicks
app.onCallbackQuery(async (query) => {
  await query.answer('Button clicked!');
  await query.editMessage(\`You selected: \${query.data}\`);
});

// File upload handling
app.onMessage(async (message) => {
  if (message.photo) {
    const file = await message.download();
    await message.reply('📸 Photo received and processed!');
  }
});

app.start();`
    }
  ];

  const features = [
    {
      icon: CheckCircle,
      title: "No Peer ID Errors",
      description: "Automatic peer resolution eliminates Pyrogram's most common issue"
    },
    {
      icon: Zap,
      title: "High Performance",
      description: "Optimized for speed with intelligent caching and memory management"
    },
    {
      icon: Code,
      title: "Modern JavaScript",
      description: "Built with modern ES6+ JavaScript, TypeScript support, and async/await patterns"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Quick Start Guide
          </h1>
          <p className="text-xl text-gray-600">
            Get up and running with Pragyan's JavaScript/TypeScript API in under 5 minutes
          </p>
        </div>

        {/* Features Overview */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white rounded-xl border border-gray-200 p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step-by-Step Guide */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Step-by-Step Tutorial
          </h2>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-8 py-6 border-b border-gray-200">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-0">
                  <SyntaxHighlighter
                    language="javascript"
                    style={tomorrow}
                    customStyle={{
                      margin: 0,
                      borderRadius: 0,
                      background: '#1a1a1a'
                    }}
                  >
                    {step.code}
                  </SyntaxHighlighter>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Ready for More?</h3>
            <p className="text-blue-100 mb-6">
              Explore advanced features and learn how to build production-ready bots
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/docs/message-handling"
                className="flex items-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                <span>Message Handling</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/examples"
                className="flex items-center space-x-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>View Examples</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickStartPage;