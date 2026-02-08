// API Configuration
// Change this based on where you're testing:
// - iOS Simulator: http://localhost:8080/api
// - Android Emulator: http://10.0.2.2:8080/api
// - Real Device: http://192.168.1.12:8080/api (your IP)
export const API_BASE_URL = 'http://localhost:8080/api';

export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  CHANGE_PASSWORD: '/auth/change-password',

  // Owner endpoints
  USERS: '/owner/users',
  MEMBERS: '/owner/members',
  TRAINERS: '/owner/trainers',
  SUBSCRIPTIONS: '/owner/subscriptions',
  PAYMENTS: '/owner/payments',
  ATTENDANCE: '/owner/attendance',
  REPORTS: '/owner/reports',

  // Trainer endpoints
  MY_MEMBERS: '/trainer/members',
  MEMBER_DETAILS: '/trainer/members/:id',

  // Customer endpoints
  MY_PROFILE: '/customer/profile',
  MY_SUBSCRIPTION: '/customer/subscription',
  MY_ATTENDANCE: '/customer/attendance',

  // Common endpoints
  MESSAGES: '/messages',
  NOTIFICATIONS: '/notifications',
};

export const ROLES = {
  OWNER: 'OWNER',
  TRAINER: 'TRAINER',
  CUSTOMER: 'CUSTOMER',
};
