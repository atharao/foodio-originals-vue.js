import api from '../axiosInstance'
import axios, { AxiosError } from 'axios'

interface ErrorResponse {
  message: Array<{
    constraints: {
      forbidden?: string
    }
  }>
}

export const deleteProductById = async (productId: number): Promise<string> => {
  try {
    await api.delete(`/sellers/products/${productId}`)
    return 'Product deleted successfully'
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ErrorResponse>
      if (axiosError.response?.data?.message) {
        const errorMessage = axiosError.response.data.message[0]?.constraints?.forbidden
        if (errorMessage) {
          return errorMessage
        }
      }
    }
    console.error('Error deleting product:', error)
    throw error
  }
}
