import { CrimeSDK } from '../src';

// Example: Complete Warden OAuth authentication flow
async function authenticationExample() {
  const sdk = new CrimeSDK({
    auth: {
      warden: {
        clientId: 'your-client-id',
        redirectUri: 'https://yourapp.com/auth/callback',
      },
    },
    debug: true,
  });

  // Step 1: Get login URL and redirect user
  const state = 'random-secure-string';
  const loginUrl = sdk.getLoginUrl(state);
  console.log('Redirect user to:', loginUrl);

  // Step 2: Handle callback (this would be in your callback handler)
  // Assume you get the authorization code from the callback
  const authCode = 'authorization-code-from-callback';

  try {
    // Handle the OAuth callback
    const callbackResult = await sdk.auth.getAuthWardenCallback({
      code: authCode,
      state: state,
    });

    console.log('Callback handled:', callbackResult);

    // Step 3: Set the received token
    // (In a real app, you'd extract the token from the callback response)
    sdk.setAuthToken('your-jwt-token', new Date(Date.now() + 3600000)); // 1 hour

    // Step 4: Now you can make authenticated requests
    console.log('Is authenticated:', sdk.isAuthenticated());

    // Step 5: When done, logout
    sdk.logout();
    console.log('Logged out, is authenticated:', sdk.isAuthenticated());

  } catch (error) {
    console.error('Authentication error:', error);
  }
}

// Example: Using API keys for different operations
async function apiKeyExample() {
  const sdk = new CrimeSDK();

  // Set API keys dynamically
  sdk.setApiKeys({
    companyKey: 'your-company-key',
    projectKey: 'your-project-key',
  });

  try {
    // Track events (uses project key)
    await sdk.trackEvent({
      endUserId: 'user-456',
      code: 'page_viewed',
      context: {
        url: '/dashboard',
        referrer: '/login',
      },
    });

    // Company operations (uses company key)
    // Note: This would require the company events endpoint to be available
    // const companyEvents = await sdk.companies.postCompanyEvents(/* ... */);

  } catch (error) {
    console.error('API key error:', error);
  }
}

// Run examples
authenticationExample();
apiKeyExample();