import apiClient from './apiClient';

export const routeService = {
  getAll: async () => {
    const response = await apiClient.get('/routes');
    return response.data;
  },

  getById: async (id) => {
    const response = await apiClient.get(`/routes/${id}`);
    return response.data;
  },

  create: async (routeData) => {
    const response = await apiClient.post('/routes', routeData);
    return response.data;
  },

  update: async (id, routeData) => {
    const response = await apiClient.put(`/routes/${id}`, routeData);
    return response.data;
  },

  delete: async (id) => {
    await apiClient.delete(`/routes/${id}`);
  },
};
