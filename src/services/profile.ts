import api from '@/services/axiosInstance'

export const getUserProfile = async () => {
  try {
    const response = await api.get('/user/profile')
    return response.data
  } catch (error) {
    console.error('Failed to fetch user data:', error)
    throw error
  }
}

export const updateUserProfile = async (updatedProfile: any) => {
  
  const userRole = localStorage.getItem('userRole')
  const formData = new FormData()
  for (const key in updatedProfile) {
      formData.append(key, updatedProfile[key])
  }

  updatedProfile?.profilePic
    ? formData.set('avatar', updatedProfile.profilePic)
    : formData.delete('avatar')
  formData.set('business_name', updatedProfile?.business_name || '')
  formData.set('address', updatedProfile?.address || '')
  formData.set('latitude', updatedProfile?.latitude || '')
  formData.set('longitude', updatedProfile?.longitude || '')

  updatedProfile?.BusinessLogo
    ? formData.set('business_avatar', updatedProfile.BusinessLogo)
    : formData.delete('business_avatar')

  try {
    if (userRole === 'seller') {
      const response = await api.put('/user/seller/profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      return response.data
    } else if (userRole === 'buyer') {
      const response = await api.put('/user/buyer/profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      return response.data
    }
  } catch (error) {
    console.error('Failed to update user profile:', error)
    throw error
  }
}
