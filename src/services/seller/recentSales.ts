import api from '../axiosInstance'

export interface RecentSale {
  id: number
  created_at: string
  updated_at: string
  customer_id: number
  status: string
  total_amount: number
  order_code: string
  order_details: Orderdetail[]
  customer: Customer
}
export interface Customer {
  id: number
  created_at: string
  updated_at: string
  name: string
  email: string
  phone_number: string
  role_id: number
  user_details?: Userdetail
  role: Role
}
export interface Userdetail {
  id: number
  created_at: string
  updated_at: string
  image_url: string
  business_name: string
  business_image_url?: any
  latitude: string
  longitude: string
  address: string
}
export interface Orderdetail {
  id: number
  created_at: string
  updated_at: string
  order_id: number
  product_id: number
  quantity: number
  unit_price: number
  product: Product
}
export interface Product {
  id: number
  created_at: string
  updated_at: string
  name: string
  quantity: number
  original_price: number
  reduced_price: number
  ingredients_allergens: string
  description: string
  pickup_window_hours: number
  pickup_window_minutes: number
  expiry_time: string
  category_id: number
  seller_id: number
  status: string
  seller: Seller
  images_url: Imagesurl[]
}
export interface Imagesurl {
  id: number
  created_at: string
  updated_at: string
  image_url: string
  product_id: number
}
export interface Seller {
  id: number
  created_at: string
  updated_at: string
  name: string
  email: string
  phone_number: string
  role_id: number
  user_details: Userdetails
  role: Role
}
export interface Role {
  id: number
  created_at: string
  updated_at: string
  role: string
}
export interface Userdetails {
  id: number
  created_at: string
  updated_at: string
  image_url: string
  business_name: string
  business_image_url: string
  latitude: string
  longitude: string
  address: string
}

export async function fetchRecentSales(): Promise<RecentSale[]> {
  try {
    const response = await api.get('/sellers/recent-sales')
    return response.data
  } catch (error) {
    console.error('Error fetching recent sales data:', error)
    throw error
  }
}
