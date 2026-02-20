export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  
  // Bus routes endpoints
  ROUTES: '/routes',
  ROUTE_DETAIL: (id) => `/routes/${id}`,
  
  // Live tracking endpoints
  BUSES: '/buses',
  BUS_DETAIL: (id) => `/buses/${id}`,
  BUS_LOCATION: (id) => `/buses/${id}/location`,
  
  // Booking endpoints
  BOOKINGS: '/bookings',
  BOOKING_DETAIL: (id) => `/bookings/${id}`,
  
  // User endpoints
  USER_PROFILE: '/users/profile',
  USER_TICKETS: '/users/tickets',
};