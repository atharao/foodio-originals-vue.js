import api from '@/services/axiosInstance';

export interface Product {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  quantity: number;
  original_price: number;
  reduced_price: number;
  ingredients_allergens: string;
  pickup_window_hours: number;
  pickup_window_minutes: number;
  expiry_time: string;
  category_id: number;
  seller_id: number;
  status: string;
  images_url: { image_url: string }[];
}

export const getProductsByStoreId = async (
  storeId: number,
  page = 1,
  offset = 15,
  searchQuery = '',
  sortBy = '',
  sortOrder = ''
): Promise<{ items: Product[], totalPages: number }> => {
  try {
    let apiUrl = `/store/${storeId}/products?page=${page}&offset=${offset}&name=${searchQuery}`;
    if (sortBy && sortOrder) {
      apiUrl += `&sortBy=${sortBy}&sortOrder=${sortOrder}`;
    }
    const response = await api.get(apiUrl);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch products by store id:', error);
    throw error;
  }
};

export const getProductsByCategoryId = async (
  categoryId: number,
  page = 1,
  offset = 15,
  searchQuery = '',
  sortBy = '',
  sortOrder = ''
): Promise<{ items: Product[], totalPages: number }> => {
  try {
    let apiUrl = `/category/${categoryId}/product?page=${page}&offset=${offset}&name=${searchQuery}`;
    if (sortBy && sortOrder) {
      apiUrl += `&sortBy=${sortBy}&sortOrder=${sortOrder}`;
    }
    const response = await api.get(apiUrl);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch products by category id:', error);
    throw error;
  }
};
