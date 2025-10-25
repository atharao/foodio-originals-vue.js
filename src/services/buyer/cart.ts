import api from '@/services/axiosInstance'

export interface Cart {
  id: number
  customer_id: number
  total_price: string
  created_at: string
  updated_at: string
  cart_items: Cartitem[]
}

export interface Cartitem {
  id: number
  cart_id: number
  product_id: number
  quantity: number
  total_price: string
  created_at: string
  updated_at: string
  product: Product
}

export interface Product {
  id: number
  name: string
  quantity: number
  original_price: string
  reduced_price: string
  ingredients_allergens: string
  pickup_window_hours: number
  pickup_window_minutes: number
  expiry_time: string
  status: string
  category_id: number
  seller_id: number
  created_at: string
  updated_at: string
  images_url: Array<{ image_url: string }>
  image_url?: string
}

export const getCartItems = async (): Promise<Cart> => {
  try {
    const response = await api.get('/buyer/cart')
    return response.data
  } catch (error) {
    console.error('Failed to fetch seller products:', error)
    throw error
  }
}

export const updateCartItem = async (productId: number, quantity: number): Promise<void> => {
  try {
    await api.post('/buyer/cart', {
      product_id: productId,
      quantity: quantity
    })
  } catch (error) {
    console.error('Failed to update cart item:', error)
    throw error
  }
}

export const deleteCartItem = async (productId: number, quantity: number): Promise<void> => {
  try {
    await api.post('/buyer/cart', {
      product_id: productId,
      quantity: quantity
    })
  } catch (error) {
    console.error('Failed to delete cart item:', error)
    throw error
  }
}

export const confirmOrder = async (cartId: number): Promise<any> => {
  try {
    const response = await api.post('/buyers/orders', { cart_id: cartId })
    return response
  } catch (error) {
    console.error('Failed to place order:', error)
  }
}
