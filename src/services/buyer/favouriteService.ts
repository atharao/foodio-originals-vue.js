import api from '@/services/axiosInstance';

export const addToFavouriteAPI = async (productId: number): Promise<void> => {
  try {
    await api.post('/buyer/favourite', { product_id: productId });
  } catch (error) {
    console.error('Failed to add to favourites:', error);
    throw error;
  }
};

export const removeFromFavouriteAPI = async (productId: number): Promise<void> => {
  try {
    await api.delete(`/buyer/favourite/${productId}`);
  } catch (error) {
    console.error('Failed to remove from favourites:', error);
    throw error;
  }
};

export const getFavourites = async (page = 1, offset = 10) => {
  try {
    const response = await api.get(`/buyer/favourite?page=${page}&offset=${offset}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch favourite products:', error);
    throw error;
  }
};



