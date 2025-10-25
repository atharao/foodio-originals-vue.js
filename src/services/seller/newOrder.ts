import api from '../axiosInstance'

export interface NewOrder {
  page: number
  nextPage: number
  prevPage?: any
  offset: number
  totalItems: number
  itemCount: number
  totalPages: number
  items: Item[]
}
export interface Item {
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
  images_url: Imagesurl[]
}
export interface Imagesurl {
  id: number
  created_at: string
  updated_at: string
  image_url: string
  product_id: number
}

export async function getNewOrders(page: number = 1, offset: number = 10, status: string) {
  try {
    const response = await api.get(
      `/sellers/orders?page=${page}&offset=${offset}&ordersStatus=${status}`
    )
    return response.data
  } catch (err) {
    console.log(err)
  }
}

export async function patchOrderStatus(orderId: number, status: string) {
  try {
    const response = await api.put(`/sellers/orders/${orderId}`, { status })
    return response.data
  } catch (err) {
    console.log(err)
  }
}
