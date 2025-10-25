import api from '@/services/axiosInstance';

export interface Category {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  seller_id: string;
}

export const getCategories = async (): Promise<Category[]> => {
  try {
    const response = await api.get('/category');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    throw error;
  }
};

