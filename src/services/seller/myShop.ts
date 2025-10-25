import api from '@/services/axiosInstance'

export interface Product {
  id: number
  created_at: string
  updated_at: string
  name: string
  quantity: number
  reduced_price: number
  original_price: number
  expiry_time: string
  ingredients_allergens: string
  description: string
  total_sales: number
  status: string
  images_url: Array<{ image_url: string }>
  image_url?: string
}
export interface PaginatedProductsResponse {
  page: number
  nextPage?: number
  prevPage?: number
  offset: number
  totalItems: number
  itemCount: number
  totalPages: number
  items: Product[]
}
export const getSellerProducts = async (
  page: number,
  limit: number,
  sortBy?: string,
  sortOrder?: string,
  name?: string
): Promise<PaginatedProductsResponse> => {
  try {
    const params: any = {
      page,
      offset: limit
    }

    if (sortBy) params.sortBy = sortBy
    if (sortOrder) params.sortOrder = sortOrder
    if (name) params.name = name

    const response = await api.get('/sellers/products', { params })
    return response.data
  } catch (error) {
    console.error('Failed to fetch seller products:', error)
    throw error
  }
}
