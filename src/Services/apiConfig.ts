// API Configuration
export const API_CONFIG = {
  // Base URL for the backend server
  BASE_URL: process.env.REACT_APP_BASE_URL || 'http://localhost:8082',
  
  // API timeout in milliseconds
  TIMEOUT: parseInt(process.env.REACT_APP_API_TIMEOUT || '30000'),
  
  // API version prefix
  API_VERSION: 'api/v1',
  
  // Endpoints that don't require authentication
  NO_AUTH_ENDPOINTS: [
    'login',
    'resetPassword', 
    'forgotPassword',
    'signup'
  ],
  
  // Headers configuration
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  
  // Retry configuration
  RETRY: {
    maxRetries: 3,
    retryDelay: 1000,
  }
}

// Helper function to get full API URL
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}/${API_CONFIG.API_VERSION}/${endpoint}`
}

// Helper function to check if endpoint requires auth
export const requiresAuth = (endpoint: string): boolean => {
  return !API_CONFIG.NO_AUTH_ENDPOINTS.includes(endpoint)
}
