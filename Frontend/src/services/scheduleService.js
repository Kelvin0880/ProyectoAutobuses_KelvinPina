import apiClient from './apiClient';

export const scheduleService = {
  getAll: async () => {
    const response = await apiClient.get('/schedules');
    return response.data;
  },

  getById: async (id) => {
    const response = await apiClient.get(`/schedules/${id}`);
    return response.data;
  },

  create: async (scheduleData) => {
    const response = await apiClient.post('/schedules', scheduleData);
    return response.data;
  },

  update: async (id, scheduleData) => {
    const response = await apiClient.put(`/schedules/${id}`, scheduleData);
    return response.data;
  },

  delete: async (id) => {
    await apiClient.delete(`/schedules/${id}`);
  },
};
