import axios from 'axios'
import api from '../axiosInstance'

export interface SigninData {
  email: string
  password: string
}

export interface SigninError {
  credential?: string[]
  email?: string[]
  password?: string[]
}

export interface SignInResponse {
  token: string
}

export const signin = async (data: SigninData): Promise<string> => {
  try {
    const response = await api.post<SignInResponse>('/auth/login', data)
    const { token } = response.data
    return token
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        const { data } = error.response
        if (data.message) {
          const signinError: SigninError = {}
          data.message.forEach((errorItem: any) => {
            const property = errorItem.property as keyof SigninError
            if (!signinError[property]) {
              signinError[property] = []
            }
            signinError[property]!.push(errorItem.message)
          })
          throw signinError
        }
      }
      throw new Error('Failed to sign in. Please try again.')
    }
    throw new Error('Network error. Please try again.')
  }
}
