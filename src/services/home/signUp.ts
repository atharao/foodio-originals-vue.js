import api from '../axiosInstance'
import axios from 'axios'

export interface SignupData {
  role: string
  name: string
  phone_number: string
  email: string
  password: string
  confirmPassword: string
  termsAccepted: boolean
}

export interface SignupError {
  name?: string[]
  role?: string[]
  phone_number?: string[]
  email?: string[]
  password?: string[]
  confirmPassword?: string[]
  termsAccepted?: string[]
}

export interface Role {
  id: number
  role: string
}

export interface FamousBrand {
  id: number
  name: string
  orderCount: number
  user_details: {
    id: number
    user_id: number
    image_url: string | null
    business_name: string | null
    business_image_url: string | null
    latitude: string | null
    longitude: string | null
    address: string | null
    created_at: string
    updated_at: string
  } | null
  role: {
    id: number
    role: string
    created_at: string
    updated_at: string
  }
}

export const getFamousBrands = async (): Promise<FamousBrand[]> => {
  try {
    const response = await api.get('famous-brands')
    const brands = response.data.map((brand: FamousBrand) => {
      return {
        ...brand,
        user_details: {
          ...brand.user_details,
          business_name: brand.user_details?.business_name,
          business_image_url: brand.user_details?.business_image_url
        }
      }
    })
    return brands
  } catch (error) {
    console.error('Failed to fetch famous brands:', error)
    throw error
  }
}

export const getRoles = async (): Promise<Role[]> => {
  try {
    const response = await api.get('/roles')
    return response.data
  } catch (error) {
    console.error('Failed to fetch roles:', error)
    throw error
  }
}

export const signup = async (data: SignupData): Promise<void> => {
  try {
    await api.post('/register', data)
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        const signupError: SignupError = {}
        error.response.data.message.forEach((errorItem: any) => {
          const property = errorItem.property as keyof SignupError
          if (!signupError[property]) {
            signupError[property] = []
          }
          signupError[property]!.push(errorItem.message)
        })
        throw signupError
      }
      throw new Error('Failed to Register. Please try again.')
    }
    throw new Error('Network error. Please try again.')
  }
}
