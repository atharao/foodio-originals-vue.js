import api from '@/services/axiosInstance';

export const getStoreLocations = async () => {
  try {
    const response = await api.get('/seller-location');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch store locations:', error);
    throw error;
  }
};
