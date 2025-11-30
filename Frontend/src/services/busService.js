import apiClient from './apiClient';

export const busService = {
  getAll: async () => {
    const response = await apiClient.get('/buses');
    return response.data;
  },

  getById: async (id) => {
    const response = await apiClient.get(`/buses/${id}`);
    return response.data;
  },

  create: async (busData) => {
    const response = await apiClient.post('/buses', busData);
    return response.data;
  },

  update: async (id, busData) => {
    const response = await apiClient.put(`/buses/${id}`, busData);
    return response.data;
  },

  delete: async (id) => {
    await apiClient.delete(`/buses/${id}`);
  },
};
