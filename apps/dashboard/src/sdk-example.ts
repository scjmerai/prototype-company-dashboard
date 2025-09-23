// Example of using the Crime SDK in the dashboard
import { CrimeSDK } from '@scjmerai/crime-sdk';

// Initialize the SDK
const sdk = new CrimeSDK({
  debug: true,
  auth: {
    projectKey: 'your-project-key',
  },
});

// Example usage
export async function trackCrimeEvent(eventData: any) {
  try {
    await sdk.trackEvent({
      name: 'crime_reported',
      properties: eventData,
    });
    console.log('Crime event tracked successfully');
  } catch (error) {
    console.error('Failed to track crime event:', error);
  }
}

// Authentication example
export function authenticateUser() {
  if (!sdk.isAuthenticated()) {
    console.log('User needs to authenticate');
    // Handle authentication
  } else {
    console.log('User is authenticated');
  }
}

export { sdk };