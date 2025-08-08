import React, { useState } from 'react';
import { Shield, Key, User, Bot, AlertTriangle, CheckCircle, Copy } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

const AuthenticationPage: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const authMethods = [
    {
      id: 'bot',
      title: "Bot Authentication",
      icon: Bot,
      description: "Authenticate using a bot token from @BotFather",
      code: `import { Pragyan } from 'pragyan';

const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  botToken: 'your-bot-token' // From @BotFather
});

// Bot authentication is automatic
app.start().then(() => {
  console.log('Bot authenticated successfully!');
});`,
      pros: ["Easy to set up", "No user interaction required", "Stable and reliable"],
      cons: ["Limited to bot API methods", "Cannot access user chats"]
    },
    {
      id: 'user',
      title: "User Authentication",
      icon: User,
      description: "Authenticate as a user account with phone number",
      code: `import { Pragyan } from 'pragyan';

const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  // No bot token for user authentication
});

// User authentication with phone number
app.start().then(async () => {
  // Pragyan will prompt for phone number and code
  console.log('User authenticated successfully!');
});

// Alternative: Programmatic authentication
app.authenticate({
  phoneNumber: '+1234567890',
  phoneCode: '12345', // From SMS
  password: 'your-2fa-password' // If 2FA is enabled
});`,
      pros: ["Full API access", "Can access user chats", "More powerful features"],
      cons: ["Requires phone verification", "More complex setup"]
    }
  ];

  const securityFeatures = [
    {
      title: "Session Management",
      description: "Secure session storage with automatic cleanup",
      code: `// Custom session storage
const app = new Pragyan({
  apiId: 'your-api-id',
  apiHash: 'your-api-hash',
  sessionStorage: {
    type: 'file', // 'memory', 'file', 'redis'
    path: './sessions/',
    encryption: true // Encrypt session files
  }
});`
    },
    {
      title: "Two-Factor Authentication",
      description: "Built-in support for 2FA with secure password handling",
      code: `// Handle 2FA authentication
app.on('passwordRequired', async () => {
  const password = await getSecurePassword(); // Your secure input method
  await app.checkPassword(password);
});

// Or provide password during authentication
app.authenticate({
  phoneNumber: '+1234567890',
  phoneCode: '12345',
  password: 'your-2fa-password'
});`
    },
    {
      title: "Token Refresh",
      description: "Automatic token refresh and session validation",
      code: `// Automatic session validation
app.on('sessionExpired', async () => {
  console.log('Session expired, re-authenticating...');
  await app.reAuthenticate();
});

// Manual session validation
const isValid = await app.validateSession();
if (!isValid) {
  await app.reAuthenticate();
}`
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Authentication
          </h1>
          <p className="text-xl text-gray-600">
            Secure JavaScript/TypeScript authentication methods for bots and user accounts
          </p>
        </div>

        {/* Authentication Methods */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Authentication Methods</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {authMethods.map((method) => {
              const Icon = method.icon;
              return (
                <div key={method.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{method.title}</h3>
                        <p className="text-gray-600 text-sm">{method.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-0 mb-6">
                    <div className="relative">
                      <button
                        onClick={() => copyToClipboard(method.code, method.id)}
                        className="absolute top-4 right-4 z-10 bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg transition-colors"
                      >
                        {copiedCode === method.id ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                      <SyntaxHighlighter
                        language="javascript"
                        style={tomorrow}
                        customStyle={{ margin: 0, borderRadius: 0 }}
                      >
                        {method.code}
                      </SyntaxHighlighter>
                    </div>
                  </div>
                  
                  <div className="px-6 pb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Pros
                        </h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {method.pros.map((pro, index) => (
                            <li key={index}>• {pro}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                          <AlertTriangle className="w-4 h-4 mr-1" />
                          Cons
                        </h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {method.cons.map((con, index) => (
                            <li key={index}>• {con}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Security Features */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Security Features</h2>
          
          <div className="space-y-8">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
                
                <div className="p-0">
                  <SyntaxHighlighter
                    language="javascript"
                    style={tomorrow}
                    customStyle={{ margin: 0, borderRadius: 0 }}
                  >
                    {feature.code}
                  </SyntaxHighlighter>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Practices */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Security Best Practices</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Store Credentials Securely</h3>
                  <p className="text-gray-600 text-sm">Never hardcode API credentials. Use environment variables or secure configuration files.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Enable Session Encryption</h3>
                  <p className="text-gray-600 text-sm">Always encrypt session files to protect authentication data at rest.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Implement Rate Limiting</h3>
                  <p className="text-gray-600 text-sm">Use Pragyan's built-in rate limiting to avoid hitting Telegram's limits.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Monitor Authentication Events</h3>
                  <p className="text-gray-600 text-sm">Log authentication events and monitor for suspicious activity.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationPage;