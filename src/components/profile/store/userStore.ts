import { computed, reactive, ref } from 'vue'
import { getUserProfile } from '@/services/profile'
import type { User } from '@/types/UserInterface'

const getEmptyUserIndexes = (): User => {
  return {
    name: '',
    email: '',
    phone_number: '',
    address: '',
    latitude: '',
    longitude: '',
    role: '',
    avatar: '',
    business_name: '',
    business_avatar: ''
  }
}

export const user = reactive<User>(getEmptyUserIndexes())

export const resetUserToEmpty = () => {
  Object.assign(user, getEmptyUserIndexes())
}

export const isLoading = ref(true)
const loadUserFromLocalStorage = () => {
  const userData = localStorage.getItem('userData')
  if (userData) {
    Object.assign(user, JSON.parse(userData))
  }
}
const saveUserToLocalStorage = () => {
  localStorage.setItem('userData', JSON.stringify(user))
}

export const initUserDetails = async () => {
  isLoading.value = true
  try {
    const userProfile = await getUserProfile()

    user.name = userProfile.name
    user.role = userProfile.role.role
    user.business_name = userProfile.user_details?.business_name
    user.email = userProfile.email
    user.phone_number = userProfile.phone_number
    user.address = userProfile.user_details?.address
    user.latitude = userProfile.user_details?.latitude
    user.longitude = userProfile.user_details?.longitude
    user.avatar = userProfile.user_details.image_url
      ? `${userProfile.user_details.image_url}?q=${Math.random().toString().slice(3)}`
      : ''
    user.business_avatar = userProfile.user_details?.business_image_url
      ? `${userProfile.user_details.business_image_url}?q=${Math.random().toString().slice(3)}`
      : ''
    saveUserToLocalStorage()
  } catch (error) {
    console.error('Failed to fetch User Data')
  } finally {
    isLoading.value = false
  }
}

export const isProfileComplete = computed(() => {
  return (
    user.business_avatar && user.business_avatar !== 'null' && user.business_name && user.address
  )
})
loadUserFromLocalStorage()
