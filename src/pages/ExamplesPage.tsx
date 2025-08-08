import React, { useState } from 'react';
import { Code, Copy, CheckCircle, Play, Github } from 'lucide-react';

const ExamplesPage: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('basic');

  const examples = {
    basic: {
      title: "Basic Bot",
      description: "Simple echo bot that replies to messages",
      code: `import { Pragyan } from 'pragyan';

const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  botToken: 'your-bot-token'
});

// Handle incoming messages
app.onMessage(async (message) => {
  // No peer ID resolution errors!
  await message.reply(\`You said: \${message.text}\`);
});

// Handle commands
app.onMessage(async (message) => {
  if (message.text === '/start') {
    await message.reply(
      'Welcome to Pragyan! 🚀\\n' +
      'This bot is powered by the next-gen Telegram library.'
    );
  }
});

// Start the bot
app.start().then(() => {
  console.log('Bot started successfully!');
});`
    },
    advanced: {
      title: "Advanced Features",
      description: "Bot with inline keyboards, file handling, and user management",
      code: `import { Pragyan, InlineKeyboard } from 'pragyan';

const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  botToken: 'your-bot-token'
});

// Command with inline keyboard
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

// Handle callback queries
app.onCallbackQuery(async (query) => {
  const data = query.data;
  
  switch (data) {
    case 'opt_1':
      await query.editMessage('You selected Option 1!');
      break;
    case 'opt_2':
      await query.editMessage('You selected Option 2!');
      break;
    case 'settings':
      await query.answer('Opening settings...', { showAlert: true });
      break;
  }
});

// File upload handler
app.onMessage(async (message) => {
  if (message.photo) {
    // Download and process photo
    const photo = await message.download();
    await message.reply('Photo received and processed!');
  }
});

// User info command
app.onMessage(async (message) => {
  if (message.text === '/whoami') {
    const user = await app.getUser(message.from.id);
    await message.reply(
      \`👤 User Info:\\n\` +
      \`Name: \${user.firstName} \${user.lastName || ''}\\n\` +
      \`Username: @\${user.username || 'N/A'}\\n\` +
      \`ID: \${user.id}\`
    );
  }
});

app.start();`
    },
    userbot: {
      title: "User Bot",
      description: "User account automation with auto-reply and message forwarding",
      code: `import { Pragyan } from 'pragyan';

const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  // No bot token for user bots
});

// Auto-reply to private messages
app.onMessage(async (message) => {
  if (message.chat.type === 'private' && !message.fromSelf) {
    // Intelligent peer resolution - no errors!
    await message.reply(
      'Thanks for your message! I\\'ll get back to you soon.',
      { scheduleDate: new Date(Date.now() + 5000) } // Delayed reply
    );
  }
});

// Forward important messages
app.onMessage(async (message) => {
  const importantKeywords = ['urgent', 'important', 'asap'];
  
  if (message.text && importantKeywords.some(keyword => 
    message.text.toLowerCase().includes(keyword)
  )) {
    // Forward to your saved messages
    await app.forwardMessage('me', message.chat.id, message.id);
  }
});

// Auto-react to messages in specific chats
app.onMessage(async (message) => {
  const autoReactChats = [-1001234567890, -1009876543210];
  
  if (autoReactChats.includes(message.chat.id)) {
    await message.react('👍');
  }
});

// Join channel/group automatically
app.on('chatJoinRequest', async (request) => {
  // Auto-approve join requests with intelligent filtering
  if (request.bio && request.bio.includes('developer')) {
    await request.approve();
  }
});

app.start();`
    },
    middleware: {
      title: "Middleware System",
      description: "Advanced bot with middleware for logging, rate limiting, and authentication",
      code: `import { Pragyan, Middleware } from 'pragyan';

const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  botToken: 'your-bot-token'
});

// Logging middleware
app.use(Middleware.logger({
  format: ':date :method :url :status :response-time ms'
}));

// Rate limiting middleware
app.use(Middleware.rateLimit({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 30, // 30 requests per minute
  message: 'Too many requests, please slow down!'
}));

// Authentication middleware
const authMiddleware = async (context, next) => {
  const adminIds = [123456789, 987654321];
  
  if (context.message.text?.startsWith('/admin')) {
    if (!adminIds.includes(context.from.id)) {
      await context.reply('⚠️ Admin access required!');
      return;
    }
  }
  
  return next();
};

app.use(authMiddleware);

// Admin commands
app.onMessage(async (message) => {
  if (message.text === '/admin stats') {
    const stats = await app.getStats();
    await message.reply(
      \`📊 Bot Statistics:\\n\` +
      \`Messages processed: \${stats.messagesProcessed}\\n\` +
      \`Active users: \${stats.activeUsers}\\n\` +
      \`Uptime: \${stats.uptime}\`
    );
  }
});

// Error handling middleware
app.use(async (context, next) => {
  try {
    return await next();
  } catch (error) {
    console.error('Error:', error);
    await context.reply('❌ Something went wrong. Please try again.');
  }
});

// Performance monitoring
app.use(Middleware.performanceMonitor({
  slowThreshold: 1000, // Log requests taking > 1 second
  onSlow: (context, duration) => {
    console.warn(\`Slow request: \${duration}ms\`);
  }
}));

app.start();`
    }
  };

  const copyToClipboard = (code: string, title: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(title);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const tabs = [
    { id: 'basic', label: 'Basic Bot', icon: '🤖' },
    { id: 'advanced', label: 'Advanced Features', icon: '⚡' },
    { id: 'userbot', label: 'User Bot', icon: '👤' },
    { id: 'middleware', label: 'Middleware', icon: '🔧' }
  ];

  const currentExample = examples[activeTab as keyof typeof examples];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Code Examples
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real-world JavaScript/TypeScript examples to get you started with Pragyan quickly
          </p>
        </div>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="text-lg">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Example Content */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{currentExample.title}</h2>
                  <p className="text-gray-600 mt-1">{currentExample.description}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => copyToClipboard(currentExample.code, currentExample.title)}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {copiedCode === currentExample.title ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Code */}
            <div className="bg-gray-900 text-white">
              <div className="flex items-center justify-between px-6 py-3 bg-gray-800">
                <div className="flex items-center space-x-2">
                  <Code className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-400">bot.js - JavaScript/TypeScript</span>
                </div>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
              <pre className="p-6 overflow-x-auto text-sm leading-relaxed">
                <code>{currentExample.code}</code>
              </pre>
            </div>
          </div>

          {/* Features Highlight */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-800">No Peer ID Errors</span>
              </div>
              <p className="text-green-700 text-sm">
                Automatic peer resolution eliminates the most common Pyrogram issue
              </p>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Play className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-800">Ready to Run</span>
              </div>
              <p className="text-blue-700 text-sm">
                All examples work out of the box with minimal configuration
              </p>
            </div>
            
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Code className="w-5 h-5 text-purple-600" />
                <span className="font-semibold text-purple-800">Production Ready</span>
              </div>
              <p className="text-purple-700 text-sm">
                Built with best practices, error handling, and performance in mind
              </p>
            </div>
          </div>

          {/* GitHub CTA */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Want More Examples?</h3>
            <p className="text-blue-100 mb-6">
              Check out our GitHub repository for more advanced examples and use cases
            </p>
            <a
              href="https://github.com/pragyan-dev/pragyan/tree/main/examples"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamplesPage;