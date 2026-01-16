/**
 * API Configuration
 * Central configuration for backend API connections
 */

// ============================================================================
// ENVIRONMENT VARIABLES
// ============================================================================

export const API_CONFIG = {
  // Base URLs
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  WEBSOCKET_URL: process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000/ws',
  
  // Environment
  ENV: process.env.NEXT_PUBLIC_BACKEND_ENV || 'development',
  IS_PRODUCTION: process.env.NEXT_PUBLIC_BACKEND_ENV === 'production',
  
  // Timeouts
  REQUEST_TIMEOUT: 10000,     // 10 seconds
  UPLOAD_TIMEOUT: 60000,      // 60 seconds for image uploads
  
  // Retry configuration
  MAX_RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,          // 1 second
  
  // Polling intervals
  PRICE_REFRESH_INTERVAL: 30000,      // 30 seconds
  DRIVER_LOCATION_INTERVAL: 10000,    // 10 seconds
  IOT_SENSOR_INTERVAL: 5000,          // 5 seconds
  
  // Twilio WhatsApp
  TWILIO_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_TWILIO_WHATSAPP || '+14155238886',
};

// ============================================================================
// FEATURE FLAGS
// ============================================================================

export const FEATURE_FLAGS = {
  // Backend integration
  USE_BACKEND_API: process.env.NEXT_PUBLIC_BACKEND_ENV === 'production',
  USE_MOCK_DATA: process.env.NEXT_PUBLIC_BACKEND_ENV !== 'production',
  
  // Feature toggles
  ENABLE_IOT_MONITORING: true,
  ENABLE_REAL_TIME_TRACKING: true,
  ENABLE_WHATSAPP_INTEGRATION: false,  // Enable when backend webhook is configured
  ENABLE_PAYMENT_GATEWAY: false,       // Enable when Razorpay/UPI is integrated
  ENABLE_WEBSOCKET: true,
  
  // UI features
  SHOW_IOT_BADGES: true,
  SHOW_FRESHNESS_SCORES: true,
  SHOW_PROFIT_CALCULATOR: true,
  ENABLE_MAP_CLUSTERING: true,
  
  // Advanced features
  ENABLE_AI_RECOMMENDATIONS: true,
  ENABLE_PREDICTIVE_ANALYTICS: false,  // Coming soon
  ENABLE_MULTI_LANGUAGE: false,        // Coming soon
};

// ============================================================================
// API ENDPOINTS
// ============================================================================

export const ENDPOINTS = {
  // Market/Price endpoints
  PRICES: {
    GET_ALL: '/api/v1/prices',
    GET_CROP: (cropName: string) => `/api/v1/prices/${cropName}`,
    UPDATE: (cropName: string) => `/api/v1/prices/${cropName}`,
    HISTORY: (cropName: string) => `/api/v1/prices/${cropName}/history`,
  },
  
  // Driver/Fleet endpoints
  DRIVERS: {
    GET_ALL: '/api/v1/drivers',
    GET_ONE: (driverId: string) => `/api/v1/drivers/${driverId}`,
    GET_LOCATION: (driverId: string) => `/api/v1/drivers/${driverId}/location`,
    GET_STREAM: (driverId: string) => `/api/v1/drivers/${driverId}/stream`,
    UPDATE_STATUS: (driverId: string) => `/api/v1/drivers/${driverId}/status`,
  },
  
  // Farmer endpoints
  FARMERS: {
    GET_ALL: '/api/v1/farmers',
    GET_ONE: (farmerId: string) => `/api/v1/farmers/${farmerId}`,
    CREATE: '/api/v1/farmers',
    UPDATE: (farmerId: string) => `/api/v1/farmers/${farmerId}`,
    GET_IOT_STATUS: (farmerId: string) => `/api/v1/farmers/${farmerId}/iot-status`,
    GET_TRANSACTIONS: (farmerId: string) => `/api/v1/farmers/${farmerId}/transactions`,
  },
  
  // Booking endpoints
  BOOKINGS: {
    GET_ALL: '/api/v1/bookings',
    GET_ONE: (bookingId: string) => `/api/v1/bookings/${bookingId}`,
    CREATE: '/api/v1/bookings',
    GET_QUOTE: '/api/v1/bookings/quote',
    CONFIRM: (bookingId: string) => `/api/v1/bookings/${bookingId}/confirm`,
    CANCEL: (bookingId: string) => `/api/v1/bookings/${bookingId}/cancel`,
    TRACK: (bookingId: string) => `/api/v1/bookings/${bookingId}/track`,
    UPDATE_STATUS: (bookingId: string) => `/api/v1/bookings/${bookingId}/status`,
  },
  
  // IoT sensor endpoints
  IOT: {
    GET_READINGS: (deviceId: string) => `/api/v1/iot/readings/${deviceId}`,
    GET_LATEST: (deviceId: string) => `/api/v1/iot/readings/${deviceId}/latest`,
    POST_READING: '/api/v1/iot/readings',
    POST_ALERT: '/api/v1/iot/alert',
    GET_DEVICE: (deviceId: string) => `/api/v1/iot/devices/${deviceId}`,
    REGISTER_DEVICE: '/api/v1/iot/devices',
  },
  
  // WhatsApp integration
  WHATSAPP: {
    WEBHOOK: '/whatsapp',
    SEND_MESSAGE: '/api/v1/whatsapp/send',
    GET_CONVERSATIONS: '/api/v1/whatsapp/conversations',
  },
  
  // Wholesaler endpoints
  WHOLESALERS: {
    GET_ALL: '/api/v1/wholesalers',
    GET_ONE: (wholesalerId: string) => `/api/v1/wholesalers/${wholesalerId}`,
    CREATE: '/api/v1/wholesalers',
    UPDATE: (wholesalerId: string) => `/api/v1/wholesalers/${wholesalerId}`,
  },
  
  // Analytics endpoints
  ANALYTICS: {
    DASHBOARD: '/api/v1/analytics/dashboard',
    REVENUE: '/api/v1/analytics/revenue',
    TRIPS: '/api/v1/analytics/trips',
    CROPS: '/api/v1/analytics/crops',
  },
  
  // WebSocket endpoints
  WEBSOCKET: {
    PRICES: '/ws/prices',
    DRIVERS: '/ws/drivers',
    IOT_ALERTS: '/ws/iot/alerts',
    BOOKINGS: '/ws/bookings',
  },
};

// ============================================================================
// HTTP HEADERS
// ============================================================================

export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
};

export const MULTIPART_HEADERS = {
  'Content-Type': 'multipart/form-data',
};

// ============================================================================
// ERROR MESSAGES
// ============================================================================

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  TIMEOUT_ERROR: 'Request timed out. Please try again.',
  UNAUTHORIZED: 'Unauthorized. Please log in.',
  NOT_FOUND: 'Resource not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Invalid data. Please check your input.',
  IOT_DEVICE_OFFLINE: 'IoT device is offline. Last reading may be outdated.',
  DRIVER_NOT_AVAILABLE: 'No drivers available at the moment.',
  BOOKING_FAILED: 'Failed to create booking. Please try again.',
};

// ============================================================================
// CACHE CONFIGURATION
// ============================================================================

export const CACHE_CONFIG = {
  // Cache durations in milliseconds
  PRICES: 30000,              // 30 seconds
  DRIVERS: 10000,             // 10 seconds
  FARMERS: 300000,            // 5 minutes
  BOOKINGS: 5000,             // 5 seconds
  IOT_READINGS: 5000,         // 5 seconds
  ANALYTICS: 600000,          // 10 minutes
};

// ============================================================================
// IOT SENSOR THRESHOLDS
// ============================================================================

export const IOT_THRESHOLDS = {
  // Temperature thresholds (Celsius)
  TEMPERATURE: {
    LEAFY_GREENS: { min: 0, max: 5, ideal: 2 },
    TOMATOES: { min: 10, max: 15, ideal: 12 },
    POTATOES: { min: 7, max: 10, ideal: 8 },
    ONIONS: { min: 0, max: 10, ideal: 5 },
    FRUITS: { min: 5, max: 10, ideal: 7 },
    DEFAULT: { min: 5, max: 15, ideal: 10 },
  },
  
  // Humidity thresholds (percentage)
  HUMIDITY: {
    LEAFY_GREENS: { min: 90, max: 95, ideal: 92 },
    TOMATOES: { min: 85, max: 90, ideal: 87 },
    POTATOES: { min: 85, max: 90, ideal: 87 },
    ONIONS: { min: 65, max: 70, ideal: 67 },
    FRUITS: { min: 85, max: 90, ideal: 87 },
    DEFAULT: { min: 80, max: 90, ideal: 85 },
  },
  
  // Freshness score levels
  FRESHNESS_SCORE: {
    EXCELLENT: { min: 90, max: 100 },
    GOOD: { min: 70, max: 89 },
    WARNING: { min: 50, max: 69 },
    CRITICAL: { min: 0, max: 49 },
  },
  
  // Alert thresholds
  ALERT_DELAYS: {
    INFO: 300000,      // 5 minutes
    WARNING: 60000,    // 1 minute
    CRITICAL: 10000,   // 10 seconds
  },
};

// ============================================================================
// MAP CONFIGURATION
// ============================================================================

export const MAP_CONFIG = {
  DEFAULT_CENTER: {
    lat: 18.5204,
    lng: 73.8567,
  },
  DEFAULT_ZOOM: 11,
  MARKER_CLUSTER_RADIUS: 50,
  MAX_ZOOM: 18,
  MIN_ZOOM: 8,
  
  // Tile layer
  TILE_URL: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  ATTRIBUTION: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
};

// ============================================================================
// PAYMENT CONFIGURATION
// ============================================================================

export const PAYMENT_CONFIG = {
  RAZORPAY_KEY: process.env.NEXT_PUBLIC_RAZORPAY_KEY || '',
  UPI_ID: process.env.NEXT_PUBLIC_UPI_ID || 'merchant@paytm',
  CURRENCY: 'INR',
  MIN_AMOUNT: 100,
  MAX_AMOUNT: 1000000,
};

// ============================================================================
// VALIDATION RULES
// ============================================================================

export const VALIDATION = {
  PHONE_REGEX: /^[+]?[0-9]{10,15}$/,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  GST_REGEX: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
  UPI_REGEX: /^[a-zA-Z0-9._-]+@[a-zA-Z]{3,}$/,
  
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 10000,
  MIN_PRICE: 1,
  MAX_PRICE: 10000,
};

// ============================================================================
// LANGUAGE SUPPORT
// ============================================================================

export const LANGUAGES = {
  en: { code: 'en', name: 'English', nativeName: 'English' },
  hi: { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  mr: { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
};

// ============================================================================
// NOTIFICATION CONFIGURATION
// ============================================================================

export const NOTIFICATION_CONFIG = {
  TOAST_DURATION: 5000,       // 5 seconds
  MAX_TOASTS: 3,
  SOUND_ENABLED: true,
  VIBRATION_ENABLED: true,
  
  PRIORITY: {
    LOW: 0,
    NORMAL: 1,
    HIGH: 2,
    URGENT: 3,
  },
};

// ============================================================================
// EXPORT UTILITY FUNCTIONS
// ============================================================================

export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

export const getWebSocketUrl = (endpoint: string): string => {
  return `${API_CONFIG.WEBSOCKET_URL}${endpoint}`;
};

export const isProduction = (): boolean => {
  return API_CONFIG.IS_PRODUCTION;
};

export const shouldUseMockData = (): boolean => {
  return FEATURE_FLAGS.USE_MOCK_DATA;
};

export const shouldUseBackend = (): boolean => {
  return FEATURE_FLAGS.USE_BACKEND_API;
};
