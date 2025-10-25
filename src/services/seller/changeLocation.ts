import api from '@/services/axiosInstance'
import axios from 'axios'

// Fetch Initial Location
export async function fetchInitialLocation() {
  try {
    const response = await api.get('/initial-location')
    const data = response.data
    return { lat: data.latitude, lng: data.longitude, address: data.address }
  } catch (error) {
    console.error('Error fetching initial location:', error)
    return {
      lat: 29.9341531,
      lng: 78.0736307,
      address: 'Shivalik Nagar, Haridwar - 249403, Uttarakhand, India'
    }
  }
}

// Reverse Geocode
const API_KEY = import.meta.env.VITE_OPEN_CAGE_API_KEY
export const reverseGeocode = async (lat: number, lng: number) => {
  try {
    const response = await axios.get('https://api.opencagedata.com/geocode/v1/json', {
      params: {
        q: `${lat}+${lng}`,
        key: API_KEY
      }
    })
    const formattedAddress = response.data.results[0]?.formatted
    return formattedAddress.replace(/Unnamed Road,?/i, '').trim()
  } catch (error) {
    console.error('Error during reverse geocoding:', error)
    return null
  }
}

// Send Location
export async function sendLocation(lat: number, lng: number): Promise<boolean> {
  try {
    const address = await reverseGeocode(lat, lng)
    if (!address) {
      throw new Error('Failed to obtain address')
    }

    const response = await api.post('/save-location', { lat, lng, address })

    if (response.status !== 200) {
      throw new Error('Failed to save location')
    }

    return true
  } catch (error) {
    console.error('Error saving location:', error)
    return false
  }
}
