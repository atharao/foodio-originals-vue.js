import api from '@/services/axiosInstance'

export interface Product {
  id: number
  created_at: string
  updated_at: string
  name: string
  quantity: number
  original_price: number
  reduced_price: number
  ingredients_allergens: string
  pickup_window_hours: number
  pickup_window_minutes: number
  description: string
  expiry_time: string
  category_id: number
  seller_id: number
  status: string
  images_url: { image_url: string }[]
}

export const getProducts = async (
  page = 1,
  offset = 15,
  searchQuery = '',
  sortBy = 'created_at',  
  sortOrder = 'DESC'    
): Promise<{ items: Product[]; totalPages: number }> => {
  try {
    const apiUrl = `/product?page=${page}&offset=${offset}&name=${searchQuery}&sortBy=${sortBy}&sortOrder=${sortOrder}`;
    const response = await api.get(apiUrl);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch products:', error);
    throw error;
  }
}

export const getProduct = async (productId: number): Promise<Product> => {
  try {
    const response = await api.get(`/product/${productId}`)
    return response.data
  } catch (error) {
    console.error('Failed to fetch product details:', error)
    throw error
  }
}
