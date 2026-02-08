import api from './api';
import storage from '../utils/storage';
import { API_ENDPOINTS } from '../constants/config';

export const authService = {
  login: async (username, password) => {
    try {
      const response = await api.post(API_ENDPOINTS.LOGIN, {
        username,
        password,
      });

      if (response.data.success) {
        const { token, ...userData } = response.data.data;

        // Store token and user data securely
        await storage.setItem('userToken', token);
        await storage.setItem('userData', JSON.stringify(userData));

        return response.data.data;
      }

      throw new Error(response.data.message || 'Login failed');
    } catch (error) {
      throw error.response?.data?.message || error.message || 'Login failed';
    }
  },

  changePassword: async (oldPassword, newPassword) => {
    try {
      const response = await api.post(API_ENDPOINTS.CHANGE_PASSWORD, {
        oldPassword,
        newPassword,
      });

      if (response.data.success && response.data.data) {
        const { token, ...userData } = response.data.data;

        // Update stored token and user data
        await storage.setItem('userToken', token);
        await storage.setItem('userData', JSON.stringify(userData));

        return response.data.data;
      }

      return response.data;
    } catch (error) {
      throw error.response?.data?.message || error.message || 'Password change failed';
    }
  },

  logout: async () => {
    await storage.removeItem('userToken');
    await storage.removeItem('userData');
  },

  getUserData: async () => {
    const userData = await storage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
  },

  getToken: async () => {
    return await storage.getItem('userToken');
  },
};
