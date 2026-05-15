import { apiClient } from './apiClient';

export const notificationService = {
  getNotifications: async () => {
    // return apiClient.get('/notifications');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, data: [] });
      }, 500);
    });
  },

  markAsRead: async (notificationId) => {
    // return apiClient.put(`/notifications/${notificationId}/read`);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 300);
    });
  },

  markAllAsRead: async () => {
    // return apiClient.put('/notifications/read-all');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 500);
    });
  },

  deleteNotification: async (notificationId) => {
    // return apiClient.delete(`/notifications/${notificationId}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 300);
    });
  }
};
