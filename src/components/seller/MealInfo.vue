<template>
  <div v-if="loading" class="w-full h-full flex justify-center items-center">
    <Loader />
  </div>
  <div class="meal-info flex md:gap-4">
    <img :src="originalMeal.image_url" alt="Meal Image" />
    <div class="meal-details">
      <h3>{{ originalMeal.name }}</h3>
      <p class="font-bold">
        Pickup Window:
        <span class="text-[#ff6600]">{{ originalMeal.countdownTimer }}</span>
      </p>
      <p>{{ truncatedIngredients }}</p>
      <div class="flex gap-4">
        <p class="line-through">₹ {{ originalMeal.original_price }}</p>
        <p class="font-bold text-black">₹ {{ originalMeal.reduced_price }}</p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import api from '@/services/axiosInstance'
import Loader from '../MyLoader.vue'
import type { FormData } from '../../views/seller/addproducts/EditMeal.vue'
import { useToast } from 'vue-toastification'
const route = useRoute()
const toast = useToast()
const loading = ref(true)

const originalMeal = ref<FormData>({
  name: '',
  category_id: null,
  ingredients_allergens: '',
  description: '',
  original_price: null,
  quantity: null,
  reduced_price: null,
  pickup_window_hours: null,
  pickup_window_minutes: null,
  images_url: [],
  expiry_time: '',
  countdownTimer: '',
  category: null
})
const fetchProductDetails = async () => {
  const productId = route.params.productId
  try {
    const response = await api.get(`/sellers/products/${productId}`)
    originalMeal.value = { ...response.data }

    if (originalMeal.value.images_url && originalMeal.value.images_url.length > 0) {
      originalMeal.value['image_url'] = originalMeal.value.images_url[0].image_url
    }
    startCountdownTimer()
  } catch (error) {
    console.error('Failed to fetch product data:', error)
    toast.error('Failed to fetch product details')
  } finally {
    loading.value = false
  }
}
function startCountdownTimer() {
  setInterval(() => {
    if (originalMeal.value) {
      if (originalMeal.value.expiry_time) {
        const remainingTime = getTimeRemaining(originalMeal.value.expiry_time)
        originalMeal.value.countdownTimer = remainingTime
      }
    }
  }, 1000)
}
function getTimeRemaining(expiryTime: string) {
  const total = Date.parse(expiryTime) - Date.now()
  if (total <= 0) {
    return 'Expired'
  }
  const seconds = Math.floor((total / 1000) % 60)
  const minutes = Math.floor((total / 1000 / 60) % 60)
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  return ` ${hours}h ${minutes}m ${seconds}s`
}
const truncatedIngredients = computed(() => {
  const maxLength = 70 
  const ingredients = originalMeal.value.ingredients_allergens
  if (ingredients.length > maxLength) {
    return ingredients.substring(0, maxLength) + '...'
  }
  return ingredients
})
// Update meal info when new data is received
const updateMeal = (newMealData: FormData) => {
  originalMeal.value = newMealData
  if (newMealData.images_url && newMealData.images_url.length > 0) {
    originalMeal.value.image_url = newMealData.images_url[0].image_url
  }
  startCountdownTimer()
}
onMounted(() => {
  fetchProductDetails()
  window.addEventListener('updateMeal', (event: any) => updateMeal(event.detail))
})
onUnmounted(() => {
  window.removeEventListener('updateMeal', (event: any) => updateMeal(event.detail))
})
</script>
<style scoped>
.meal-info {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}
.meal-info img {
  width: 150px;
  height: auto;
  margin-right: 20px;
}
.meal-details h3 {
  margin: 0;
  font-size: 20px;
  color: #000;
}
.meal-details p {
  margin: 5px 0;
  color: #666;
}
h3 {
  font-weight: 550;
  margin-bottom: 1rem;
}
</style>