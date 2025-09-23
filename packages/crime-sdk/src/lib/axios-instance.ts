import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

// Custom axios instance for Orval generated clients
export const customAxiosInstance = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add authentication headers
customAxiosInstance.interceptors.request.use(
  (config) => {
    // Add authentication headers based on the endpoint
    const authToken = getAuthToken();
    const projectKey = getProjectKey();
    const companyKey = getCompanyKey();

    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }

    if (projectKey && config.url?.includes('/events')) {
      config.headers['X-Project-Key'] = projectKey;
    }

    if (companyKey && (config.url?.includes('/companies') || config.url?.includes('/endusers'))) {
      config.headers['X-API-Key'] = companyKey;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
customAxiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle token expiration
      handleTokenExpiration();
    }
    return Promise.reject(error);
  }
);

// Helper functions - these will be implemented by the SDK user
function getAuthToken(): string | null {
  // This will be set by the SDK configuration
  return (globalThis as any).__CRIME_SDK_AUTH_TOKEN__ || null;
}

function getProjectKey(): string | null {
  return (globalThis as any).__CRIME_SDK_PROJECT_KEY__ || null;
}

function getCompanyKey(): string | null {
  return (globalThis as any).__CRIME_SDK_COMPANY_KEY__ || null;
}

function handleTokenExpiration(): void {
  // This will be implemented by the token manager
  console.warn('Authentication token expired. Please refresh your token.');
}

// Export the default axios instance function for Orval
export default <T = any>(config: AxiosRequestConfig): Promise<T> => {
  return customAxiosInstance(config).then((response) => response.data);
};