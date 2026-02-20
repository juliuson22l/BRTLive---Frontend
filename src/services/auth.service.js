import apiClient from './api.service';
import { API_ENDPOINTS } from '../config/api.config';

const authService = {
  // Login
  login: async (username, password) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.LOGIN, {
        username,
        password,
      });
      
      // Handle different token response formats
      const token = response.data.access_token || response.data.token;
      const user = response.data.user || response.data;
      
      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  // Register
  register: async (userData) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.REGISTER, {
        full_name: userData.full_name,
        username: userData.username,
        email: userData.email,
        password: userData.password,
        role: userData.role,
      });
      
      // Handle different token response formats
      const token = response.data.access_token || response.data.token;
      const user = response.data.user || response.data;
      
      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  // Get current user
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

export default authService;
