import api from '@/services/axiosInstance';

export interface Review {
  id: number;
  product_id: number;
  rating: number;
  message: string;
  created_at: string;
  updated_at: string;
  product: {
    id: number;
    created_at: string;
    updated_at: string;
    name: string;
    quantity: number;
    original_price: number;
    reduced_price: number;
    ingredients_allergens: string;
    description: string | null;
    pickup_window_hours: number;
    pickup_window_minutes: number;
    expiry_time: string;
    category_id: number;
    seller_id: number;
    status: string;
    images_url: { image_url: string }[];
  };
}

export const getReviews = async (): Promise<Review[]> => {
  try {
    const response = await api.get('/product-review');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch reviews:', error);
    throw error;
  }
};

export const submitReviewAPI = async (reviewData: { product_id: number; rating: number; message: string }): Promise<Review> => {
  try {
    const response = await api.post('/product-review', reviewData);
    return response.data;
  } catch (error) {
    console.error('Failed to submit review:', error);
    throw error;
  }
};

