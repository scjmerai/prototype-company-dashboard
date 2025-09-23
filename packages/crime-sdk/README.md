# Crime SDK

[![npm version](https://badge.fury.io/js/@scjmerai%2Fcrime-sdk.svg)](https://badge.fury.io/js/@scjmerai%2Fcrime-sdk)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-%230074c1.svg)](http://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A TypeScript SDK for the Crime & Configuration API, providing analytics and event tracking capabilities with Warden authentication integration.

## 🚀 Features

- **Full TypeScript Support** - Complete type safety with auto-generated types from OpenAPI spec
- **Multiple Authentication Methods** - Support for Warden OAuth, JWT tokens, API keys, and project keys
- **Type-Safe Event Tracking** - Define your event schemas for compile-time validation
- **Auto-Generated API Clients** - Built with Orval for consistent API integration
- **Debug Mode** - Comprehensive request/response logging for development
- **ESM & CommonJS** - Works in both Node.js and browser environments
- **Built-in Error Handling** - Automatic retry logic and error management

## 📦 Installation

```bash
npm install @scjmerai/crime-sdk
```

## 🔧 Quick Start

### Basic Usage

```typescript
import { CrimeSDK } from '@scjmerai/crime-sdk';

// Initialize the SDK
const sdk = new CrimeSDK({
  auth: {
    projectKey: 'your-project-key', // For event tracking
    companyKey: 'your-company-key', // For server-side operations
  },
  debug: true, // Enable logging in development
});

// Track an event
await sdk.trackEvent({
  endUserId: 'user-123',
  code: 'button_clicked',
  context: {
    button: 'signup',
    page: '/landing',
  },
});
```

### Warden OAuth Authentication

```typescript
import { CrimeSDK } from '@scjmerai/crime-sdk';

const sdk = new CrimeSDK({
  auth: {
    warden: {
      clientId: 'your-client-id',
      redirectUri: 'https://yourapp.com/auth/callback',
    },
  },
});

// Get login URL
const loginUrl = sdk.getLoginUrl('state-string');
// Redirect user to loginUrl...

// Handle callback
const callbackResult = await sdk.auth.getAuthWardenCallback({
  code: 'auth-code-from-callback',
  state: 'state-string',
});

// Set received token
sdk.setAuthToken('jwt-token');
```

## 🏗️ API Reference

### CrimeSDK

The main SDK class providing access to all Crime API functionality.

#### Constructor Options

```typescript
interface SDKConfig {
  baseUrl?: string; // Default: https://www.thepeach.ai/api/crime-and-configuration
  auth?: {
    warden?: {
      clientId: string;
      redirectUri: string;
    };
    token?: string;        // JWT Bearer token
    companyKey?: string;   // Company API key
    projectKey?: string;   // Project key for event tracking
  };
  debug?: boolean;         // Default: false
  timeout?: number;        // Default: 10000ms
  headers?: Record<string, string>;
}
```

#### Methods

##### `trackEvent(options)`

Track an event with optional type safety.

```typescript
await sdk.trackEvent({
  endUserId: 'user-123',
  code: 'event_code',
  context: {
    // Any additional data
  },
});
```

##### `getLoginUrl(state?)`

Get Warden OAuth login URL.

```typescript
const url = sdk.getLoginUrl('optional-state');
```

##### `setAuthToken(token, expiresAt?)`

Set JWT authentication token.

```typescript
sdk.setAuthToken('jwt-token', new Date(Date.now() + 3600000));
```

##### `setApiKeys(keys)`

Set API keys for authentication.

```typescript
sdk.setApiKeys({
  companyKey: 'company-key',
  projectKey: 'project-key',
});
```

##### `isAuthenticated()`

Check if user is authenticated.

```typescript
const isAuth = sdk.isAuthenticated();
```

##### `logout()`

Clear authentication data.

```typescript
sdk.logout();
```

### Generated API Clients

Access the raw API clients for advanced usage:

```typescript
// Authentication operations
await sdk.auth.getAuthWardenLogin(params);
await sdk.auth.getAuthWardenCallback(params);

// Company operations
await sdk.companies.postCompanyEvents(companyId, eventData);

// Event operations
await sdk.events.postEvents(eventData);
```

## 📝 Type-Safe Event Tracking

Define your application's event schemas for compile-time validation:

```typescript
interface AppEvents {
  button_clicked: {
    button: string;
    page: string;
    source?: string;
  };
  page_viewed: {
    url: string;
    referrer?: string;
  };
  purchase_completed: {
    productId: string;
    amount: number;
    currency: string;
  };
}

// Type-safe tracking function
async function trackEvent<K extends keyof AppEvents>(
  eventCode: K,
  endUserId: string,
  context: AppEvents[K]
) {
  return sdk.trackEvent({
    endUserId,
    code: eventCode,
    context,
  });
}

// Usage with full type checking
await trackEvent('button_clicked', 'user-123', {
  button: 'signup',
  page: '/landing',
  source: 'navbar', // TypeScript ensures this matches the schema
});
```

## 🔑 Authentication

The SDK supports multiple authentication methods:

### 1. Warden OAuth Flow

For user-based authentication:

```typescript
const sdk = new CrimeSDK({
  auth: {
    warden: {
      clientId: 'your-client-id',
      redirectUri: 'https://yourapp.com/callback',
    },
  },
});
```

### 2. JWT Bearer Token

For authenticated API requests:

```typescript
const sdk = new CrimeSDK({
  auth: {
    token: 'your-jwt-token',
  },
});
```

### 3. Company API Key

For server-side operations:

```typescript
const sdk = new CrimeSDK({
  auth: {
    companyKey: 'your-company-key',
  },
});
```

### 4. Project Key

For client-side event tracking:

```typescript
const sdk = new CrimeSDK({
  auth: {
    projectKey: 'your-project-key',
  },
});
```

## 🐛 Debug Mode

Enable debug mode to see detailed request/response logs:

```typescript
const sdk = new CrimeSDK({
  debug: true,
});

// Will log all requests and responses to console
await sdk.trackEvent(/* ... */);
```

## 📚 Examples

Check the `/examples` directory for more detailed usage examples:

- `basic-usage.ts` - Basic SDK initialization and event tracking
- `authentication-flow.ts` - Complete OAuth flow and API key usage
- `event-tracking.ts` - Advanced event tracking with type safety

## 🛠️ Development

### Building

```bash
npm run build
```

### Testing

```bash
npm test
```

### Generating API Clients

```bash
npm run generate
```

This regenerates the TypeScript clients from the OpenAPI specification.

## 📄 License

MIT © [scjmerai](https://github.com/scjmerai)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

- Create an issue on [GitHub](https://github.com/scjmerai/crime-sdk/issues)
- Check the [API documentation](https://docs.crime.orchard9.ai)

---

Made with ❤️ for the Crime & Configuration API