import api from '../axiosInstance'

export interface SalesData {
  date: string
  revenue: number
}

export async function fetchSalesData(year: number): Promise<SalesData[]> {
  try {
    const response = await api.get(`seller-statistics/${year}`)
    return response.data
  } catch (error) {
    console.error('Error fetching sales data:', error)
    throw error
  }
}
