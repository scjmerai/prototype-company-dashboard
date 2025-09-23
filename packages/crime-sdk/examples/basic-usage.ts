import { CrimeSDK } from '../src';

// Initialize the SDK
const sdk = new CrimeSDK({
  auth: {
    // For server-side usage
    companyKey: 'your-company-api-key',

    // For client-side event tracking
    projectKey: 'your-project-key',

    // For Warden OAuth (optional)
    warden: {
      clientId: 'your-client-id',
      redirectUri: 'https://yourapp.com/auth/callback',
    },
  },
  debug: true, // Enable debug logging
});

async function main() {
  try {
    // Track an event
    const eventResult = await sdk.trackEvent({
      endUserId: 'user-123',
      code: 'button_clicked',
      context: {
        button: 'signup',
        page: '/landing',
        source: 'marketing_campaign',
      },
    });

    console.log('Event tracked:', eventResult);

    // Get Warden login URL for OAuth
    const loginUrl = sdk.getLoginUrl('random-state-string');
    console.log('Login URL:', loginUrl);

    // Check authentication status
    console.log('Is authenticated:', sdk.isAuthenticated());

    // Use generated API clients directly for advanced operations
    const wardenLogin = await sdk.auth.getAuthWardenLogin({
      redirect_uri: 'https://yourapp.com/callback',
    });
    console.log('Warden login response:', wardenLogin);

  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the example
main();