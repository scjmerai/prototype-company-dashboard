import { CrimeSDK } from '../src';

// Example: Advanced event tracking with type safety
const sdk = new CrimeSDK({
  auth: {
    projectKey: 'your-project-key',
  },
});

// Define your application's event types for type safety
interface AppEvents {
  button_clicked: {
    button: string;
    page: string;
    source?: string;
  };
  page_viewed: {
    url: string;
    referrer?: string;
    duration?: number;
  };
  user_signup: {
    method: 'email' | 'google' | 'facebook';
    plan: 'free' | 'premium' | 'enterprise';
  };
  purchase_completed: {
    productId: string;
    amount: number;
    currency: string;
    paymentMethod: string;
  };
}

// Type-safe event tracking function
async function trackTypedEvent<K extends keyof AppEvents>(
  eventCode: K,
  endUserId: string,
  context: AppEvents[K]
) {
  try {
    const result = await sdk.trackEvent({
      endUserId,
      code: eventCode,
      context,
    });

    console.log(`✅ Tracked ${eventCode} for user ${endUserId}:`, result);
    return result;
  } catch (error) {
    console.error(`❌ Failed to track ${eventCode}:`, error);
    throw error;
  }
}

// Example usage with type safety
async function eventTrackingExamples() {
  const userId = 'user-789';

  // Track button click - TypeScript will enforce the correct context shape
  await trackTypedEvent('button_clicked', userId, {
    button: 'upgrade',
    page: '/pricing',
    source: 'navbar',
  });

  // Track page view
  await trackTypedEvent('page_viewed', userId, {
    url: '/dashboard',
    referrer: '/login',
    duration: 45000, // 45 seconds
  });

  // Track user signup
  await trackTypedEvent('user_signup', userId, {
    method: 'email',
    plan: 'premium',
  });

  // Track purchase
  await trackTypedEvent('purchase_completed', userId, {
    productId: 'premium-plan',
    amount: 29.99,
    currency: 'USD',
    paymentMethod: 'stripe',
  });

  // Batch tracking example
  const events = [
    {
      endUserId: userId,
      code: 'page_viewed',
      context: { url: '/onboarding/step1' },
    },
    {
      endUserId: userId,
      code: 'button_clicked',
      context: { button: 'next', page: '/onboarding/step1' },
    },
    {
      endUserId: userId,
      code: 'page_viewed',
      context: { url: '/onboarding/step2' },
    },
  ];

  // Track multiple events
  for (const event of events) {
    await sdk.trackEvent(event);
  }
}

// Error handling and retry example
async function trackEventWithRetry(
  endUserId: string,
  code: string,
  context: any,
  maxRetries = 3
) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await sdk.trackEvent({
        endUserId,
        code,
        context,
      });
    } catch (error) {
      console.warn(`Attempt ${attempt} failed:`, error);

      if (attempt === maxRetries) {
        console.error('Max retries reached, giving up');
        throw error;
      }

      // Wait before retry (exponential backoff)
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
    }
  }
}

// Run examples
eventTrackingExamples().catch(console.error);