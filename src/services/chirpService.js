import { apiClient } from './apiClient';

export const chirpService = {
  getChirps: async () => {
    // return apiClient.get('/chirps');
    return Promise.resolve([]);
  },

  createChirp: async (content) => {
    // return apiClient.post('/chirps', { content });
    
    // Simulate API delay and potential failure
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // 5% chance of failure for testing optimistic UI rollbacks
        if (Math.random() < 0.05) {
          reject(new Error('Simulated network failure'));
        } else {
          resolve({ success: true, timestamp: new Date().toISOString() });
        }
      }, 600);
    });
  },

  deleteChirp: async (chirpId) => {
    // return apiClient.delete(`/chirps/${chirpId}`);
    return new Promise((resolve) => setTimeout(resolve, 500));
  },

  likeChirp: async (chirpId) => {
    // return apiClient.post(`/chirps/${chirpId}/like`);
    return new Promise((resolve) => setTimeout(resolve, 300));
  },

  unlikeChirp: async (chirpId) => {
    // return apiClient.delete(`/chirps/${chirpId}/like`);
    return new Promise((resolve) => setTimeout(resolve, 300));
  },

  rechirp: async (chirpId) => {
    // return apiClient.post(`/chirps/${chirpId}/rechirp`);
    return new Promise((resolve) => setTimeout(resolve, 300));
  },

  unrechirp: async (chirpId) => {
    // return apiClient.delete(`/chirps/${chirpId}/rechirp`);
    return new Promise((resolve) => setTimeout(resolve, 300));
  }
};
