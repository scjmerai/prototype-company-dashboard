
function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Crime SDK</h1>
            </div>
            <nav className="flex space-x-6">
              <a href="#docs" className="text-gray-600 hover:text-gray-900">Documentation</a>
              <a href="#examples" className="text-gray-600 hover:text-gray-900">Examples</a>
              <a href="https://github.com/scjmerai/crime-sdk" className="text-gray-600 hover:text-gray-900">GitHub</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            TypeScript SDK for
            <span className="text-blue-600 block">Crime & Configuration API</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A comprehensive, type-safe SDK for analytics and event tracking with Warden authentication integration.
            Built with Orval for guaranteed API compatibility.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Get Started
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              View Examples
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Crime SDK?</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-blue-600 text-xl">🔒</span>
            </div>
            <h4 className="text-xl font-semibold mb-3">Multiple Auth Methods</h4>
            <p className="text-gray-600">Support for Warden OAuth, JWT tokens, API keys, and project keys with automatic token management.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-green-600 text-xl">⚡</span>
            </div>
            <h4 className="text-xl font-semibold mb-3">Type-Safe Event Tracking</h4>
            <p className="text-gray-600">Define your event schemas for compile-time validation and enhanced developer experience.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-purple-600 text-xl">🛠️</span>
            </div>
            <h4 className="text-xl font-semibold mb-3">Auto-Generated</h4>
            <p className="text-gray-600">Built with Orval from OpenAPI specs ensuring API compatibility and up-to-date types.</p>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section id="docs" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Quick Start</h3>
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold mb-4">Installation</h4>
              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
                npm install @scjmerai/crime-sdk
              </div>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-4">Basic Usage</h4>
              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <pre>{`import { CrimeSDK } from '@scjmerai/crime-sdk';

const sdk = new CrimeSDK({
  auth: {
    projectKey: 'your-project-key',
  },
});

await sdk.trackEvent({
  endUserId: 'user-123',
  code: 'button_clicked',
  context: {
    button: 'signup',
    page: '/landing',
  },
});`}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Examples */}
      <section id="examples" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Examples</h3>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h4 className="text-xl font-semibold mb-4">Authentication Flow</h4>
            <p className="text-gray-600 mb-4">Complete Warden OAuth integration with token management.</p>
            <a href="https://github.com/scjmerai/crime-sdk/blob/master/examples/authentication-flow.ts"
               className="text-blue-600 hover:text-blue-700 font-medium">
              View Example →
            </a>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h4 className="text-xl font-semibold mb-4">Type-Safe Event Tracking</h4>
            <p className="text-gray-600 mb-4">Define custom event schemas for compile-time validation.</p>
            <a href="https://github.com/scjmerai/crime-sdk/blob/master/examples/event-tracking.ts"
               className="text-blue-600 hover:text-blue-700 font-medium">
              View Example →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white font-bold text-sm">C</span>
                </div>
                <span className="font-bold">Crime SDK</span>
              </div>
              <p className="text-gray-400 text-sm">
                TypeScript SDK for Crime & Configuration API
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Documentation</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">API Reference</a></li>
                <li><a href="#" className="hover:text-white">Type Definitions</a></li>
                <li><a href="#" className="hover:text-white">Migration Guide</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Examples</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Basic Usage</a></li>
                <li><a href="#" className="hover:text-white">Authentication</a></li>
                <li><a href="#" className="hover:text-white">Event Tracking</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Community</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="https://github.com/scjmerai/crime-sdk" className="hover:text-white">GitHub</a></li>
                <li><a href="https://github.com/scjmerai/crime-sdk/issues" className="hover:text-white">Issues</a></li>
                <li><a href="#" className="hover:text-white">Contributing</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 mt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Crime SDK. MIT License. Built with ❤️ for the Crime & Configuration API.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;