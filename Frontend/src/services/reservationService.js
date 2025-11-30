import apiClient from './apiClient';

export const reservationService = {
  getAll: async () => {
    const response = await apiClient.get('/reservations');
    return response.data;
  },

  getById: async (id) => {
    const response = await apiClient.get(`/reservations/${id}`);
    return response.data;
  },

  create: async (reservationData) => {
    const response = await apiClient.post('/reservations', reservationData);
    return response.data;
  },

  delete: async (id) => {
    await apiClient.delete(`/reservations/${id}`);
  },
};
