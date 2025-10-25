import api from '@/services/axiosInstance';

interface CartItem {
  product_id: number;
  quantity: number;
}

export const addToCartAPI = async (cartItem: CartItem): Promise<void> => {
  try {
    await api.post('/buyer/cart', cartItem);
  } catch (error) {
    console.error('Failed to add to cart:', error);
    throw error;
  }
};
