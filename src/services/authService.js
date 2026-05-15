import { apiClient } from './apiClient';

export const authService = {
  login: async (email, password) => {
    // return apiClient.post('/auth/login', { email, password });
    
    // Simulating API call for now
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: { id: '1', name: 'Arjun Dev', handle: '@arjun_dev', avatar: 'https://i.pravatar.cc/150?u=arjun' },
          token: 'mock-jwt-token'
        });
      }, 800);
    });
  },

  register: async (name, email, password) => {
    // return apiClient.post('/auth/register', { name, email, password });
    
    // Simulating API call for now
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: { id: '2', name, handle: '@new_user', avatar: null },
          token: 'mock-jwt-token'
        });
      }, 800);
    });
  },

  logout: async () => {
    // return apiClient.post('/auth/logout');
    return Promise.resolve();
  },
  
  getCurrentUser: async () => {
    // return apiClient.get('/auth/me');
    return Promise.resolve(null);
  }
};
