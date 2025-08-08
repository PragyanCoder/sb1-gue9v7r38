import React, { useState } from 'react';
import { Search, Code, ArrowRight, Copy, CheckCircle } from 'lucide-react';

const APIReference: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const apiSections = [
    {
      title: "Client",
      methods: [
        {
          name: "new Pragyan(config)",
          description: "Initialize a new Pragyan client instance",
          parameters: "config: ClientConfig",
          returns: "Pragyan",
          example: `const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  botToken: 'your-bot-token'
});`
        },
        {
          name: "start()",
          description: "Start the client and establish connection",
          parameters: "none",
          returns: "Promise<void>",
          example: `await app.start();
console.log('Client started successfully!');`
        },
        {
          name: "stop()",
          description: "Stop the client and cleanup resources",
          parameters: "none", 
          returns: "Promise<void>",
          example: `await app.stop();
console.log('Client stopped gracefully');`
        }
      ]
    },
    {
      title: "Messages",
      methods: [
        {
          name: "sendMessage(chatId, text, options?)",
          description: "Send a text message to a chat (with automatic peer resolution)",
          parameters: "chatId: string | number, text: string, options?: MessageOptions",
          returns: "Promise<Message>",
          example: `// No more peer ID errors!
const message = await app.sendMessage(
  'username_or_chat_id', 
  'Hello from Pragyan!',
  { parseMode: 'markdown' }
);`
        },
        {
          name: "sendPhoto(chatId, photo, options?)",
          description: "Send a photo to a chat",
          parameters: "chatId: string | number, photo: string | Buffer, options?: PhotoOptions",
          returns: "Promise<Message>",
          example: `const message = await app.sendPhoto(
  chatId,
  './image.jpg',
  { caption: 'Check out this photo!' }
);`
        },
        {
          name: "editMessage(chatId, messageId, text, options?)",
          description: "Edit an existing message",
          parameters: "chatId: string | number, messageId: number, text: string, options?: EditOptions",
          returns: "Promise<Message>",
          example: `await app.editMessage(
  chatId,
  messageId,
  'Updated message content'
);`
        }
      ]
    },
    {
      title: "Event Handling",
      methods: [
        {
          name: "on(event, handler)",
          description: "Register an event handler",
          parameters: "event: string, handler: Function",
          returns: "void",
          example: `app.on('message', async (message) => {
  console.log('Received:', message.text);
  await message.reply('Got your message!');
});`
        },
        {
          name: "onMessage(handler)",
          description: "Handle incoming messages",
          parameters: "handler: (message: Message) => void",
          returns: "void",
          example: `app.onMessage(async (message) => {
  if (message.text?.startsWith('/start')) {
    await message.reply('Welcome to Pragyan!');
  }
});`
        },
        {
          name: "onCallbackQuery(handler)",
          description: "Handle callback queries from inline keyboards",
          parameters: "handler: (query: CallbackQuery) => void",
          returns: "void",
          example: `app.onCallbackQuery(async (query) => {
  await query.answer('Button clicked!');
});`
        }
      ]
    },
    {
      title: "User Management",
      methods: [
        {
          name: "getUser(userId)",
          description: "Get user information (with intelligent caching)",
          parameters: "userId: string | number",
          returns: "Promise<User>",
          example: `const user = await app.getUser('username');
console.log(user.firstName, user.lastName);`
        },
        {
          name: "getChat(chatId)",
          description: "Get chat information",
          parameters: "chatId: string | number", 
          returns: "Promise<Chat>",
          example: `const chat = await app.getChat(-1001234567890);
console.log(chat.title);`
        },
        {
          name: "getChatMember(chatId, userId)",
          description: "Get chat member information",
          parameters: "chatId: string | number, userId: string | number",
          returns: "Promise<ChatMember>",
          example: `const member = await app.getChatMember(chatId, userId);
console.log('Status:', member.status);`
        }
      ]
    }
  ];

  const copyToClipboard = (code: string, methodName: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(methodName);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredSections = apiSections.map(section => ({
    ...section,
    methods: section.methods.filter(method =>
      method.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      method.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(section => section.methods.length > 0);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            API Reference
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Complete JavaScript/TypeScript API reference for all Pragyan methods and classes
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search API methods..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
          </div>
        </div>

        {/* API Sections */}
        <div className="max-w-6xl mx-auto">
          {filteredSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Code className="w-6 h-6 mr-2 text-blue-600" />
                {section.title}
              </h2>
              
              <div className="space-y-6">
                {section.methods.map((method, methodIndex) => (
                  <div key={methodIndex} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                    <div className="mb-4">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 font-mono">
                        {method.name}
                      </h3>
                      <p className="text-gray-600 mb-3">{method.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-semibold text-gray-700">Parameters:</span>
                          <code className="ml-2 bg-gray-100 px-2 py-1 rounded text-blue-600">
                            {method.parameters}
                          </code>
                        </div>
                        <div>
                          <span className="font-semibold text-gray-700">Returns:</span>
                          <code className="ml-2 bg-gray-100 px-2 py-1 rounded text-purple-600">
                            {method.returns}
                          </code>
                        </div>
                      </div>
                    </div>
                    
                    {/* Code Example */}
                    <div className="relative">
                      <div className="bg-gray-900 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-gray-400 text-sm">Example</span>
                          <button
                            onClick={() => copyToClipboard(method.example, method.name)}
                            className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors text-sm"
                          >
                            {copiedCode === method.name ? (
                              <>
                                <CheckCircle className="w-4 h-4" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="text-sm text-white overflow-x-auto">
                          <code>{method.example}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredSections.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No results found</h3>
            <p className="text-gray-500">Try searching with different keywords</p>
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Building?</h3>
          <p className="text-blue-100 mb-6">
            Get started with Pragyan today and experience the difference
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="/installation"
              className="flex items-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <span>Install Now</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/examples"
              className="flex items-center space-x-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              <span>View Examples</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIReference;