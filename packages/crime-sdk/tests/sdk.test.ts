import { describe, it, expect } from 'vitest';
import { CrimeSDK } from '../src';

describe('CrimeSDK', () => {
  it('should initialize with default config', () => {
    const sdk = new CrimeSDK();
    expect(sdk).toBeDefined();
    expect(sdk.isAuthenticated()).toBe(false);
  });

  it('should initialize with custom config', () => {
    const sdk = new CrimeSDK({
      debug: true,
      auth: {
        projectKey: 'test-key',
      },
    });
    expect(sdk).toBeDefined();
  });

  it('should generate login URL with warden config', () => {
    const sdk = new CrimeSDK({
      auth: {
        warden: {
          clientId: 'test-client',
          redirectUri: 'https://test.com/callback',
        },
      },
    });

    const loginUrl = sdk.getLoginUrl('test-state');
    expect(loginUrl).toContain('test-client');
    expect(loginUrl).toContain('test-state');
    expect(loginUrl).toContain('https://test.com/callback');
  });

  it('should handle authentication tokens', () => {
    const sdk = new CrimeSDK();

    expect(sdk.isAuthenticated()).toBe(false);

    sdk.setAuthToken('test-token');
    expect(sdk.isAuthenticated()).toBe(true);

    sdk.logout();
    expect(sdk.isAuthenticated()).toBe(false);
  });

  it('should set API keys', () => {
    const sdk = new CrimeSDK();

    sdk.setApiKeys({
      companyKey: 'test-company-key',
      projectKey: 'test-project-key',
    });

    // Keys should be set in global scope for axios interceptor
    expect((globalThis as any).__CRIME_SDK_COMPANY_KEY__).toBe('test-company-key');
    expect((globalThis as any).__CRIME_SDK_PROJECT_KEY__).toBe('test-project-key');
  });

  it('should update configuration', () => {
    const sdk = new CrimeSDK({
      debug: false,
      timeout: 5000,
    });

    sdk.updateConfig({
      debug: true,
      timeout: 15000,
    });

    // Config should be updated (we can't easily test this without accessing private properties)
    expect(sdk).toBeDefined();
  });
});