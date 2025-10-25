import api from '@/services/axiosInstance';

export const getOrders = async (page:number, offset:number) => {
  try {
    const response = await api.get(`/buyers/orders?page=${page}&offset=${offset}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch orders:', error);
    throw error;
  }
};


export const getOrderDetails = async (orderId:number) => {
  try {
    const response = await api.get(`/buyers/orders/${orderId}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch order details:', error);
    throw error;
  }
};
