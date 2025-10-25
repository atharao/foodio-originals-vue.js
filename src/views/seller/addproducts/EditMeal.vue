<template>
  <div class="wrapper">
    <div
      v-if="isLoading"
      class="fixed inset-0 flex justify-center items-center z-50 bg-gray-200 bg-opacity-75"
    >
      <Loader />
    </div>
    <div v-else class="edit-meal-container">
      <h2 class="text-[#FF7629] font-bold">Edit Meal</h2>
      <MealInfo />
      <form @submit.prevent="saveMeal">
        <div class="details-section">
          <h3 class="underline text-xl font-bold text-[#ff6600] mb-4">Enter Details</h3>
          <div class="form-group">
            <label for="name">Name<span class="text-red-500">*</span></label>
            <div class="flex flex-col w-[60%] md:w-[50%]">
              <input
                type="text"
                id="name"
                class="line-field"
                v-model="meal.name"
                @keydown.enter.prevent
              />
              <span v-if="errors.name" class="error">{{ errors.name }}</span>
            </div>
          </div>
          <div class="form-group">
            <label for="category">Category<span class="text-red-500">*</span></label>
            <div class="flex flex-col w-[60%] md:w-[50%]">
              <Multiselect
                v-model="meal.category"
                :options="categories"
                label="name"
                track-by="id"
                :searchable="true"
                :close-on-select="true"
                placeholder="Choose a category"
                :max-height="250"
                class="border border-black-400"
              />
              <span v-if="errors.category_id" class="error">{{ errors.category_id }}</span>
            </div>
          </div>
          <div class="form-group">
            <label for="images">
              Item Images<span class="text-red-500">*</span>
              <p class="text-sm">(max 3)</p>
            </label>
            <div class="flex flex-col w-[60%] md:w-[50%]">
              <div class="item-images flex">
                <div v-if="meal.images_url.length > 0">
                  <div class="image-preview" v-for="(image, index) in meal.images_url" :key="index">
                    <img :src="image.image_url" alt="" />
                    <button type="button" class="remove-image" @click="openDeleteModal(index)">
                      <Delete />
                    </button>
                  </div>
                </div>
                <div v-if="imagePreviews.length > 0">
                  <div class="image-preview" v-for="(image, index) in imagePreviews" :key="index">
                    <img :src="image" alt="" />
                    <button type="button" class="remove-image" @click="removeImage(index)">
                      X
                    </button>
                  </div>
                </div>
              </div>
              <input
                type="file"
                id="images"
                v-if="imagePreviews.length + meal.images_url.length < 3"
                @change="handleImageUpload"
                multiple
              />

              <span v-if="errors.avatars" class="error">{{ errors.avatars }}</span>
            </div>
          </div>
          <div class="form-group">
            <label for="quantity">Quantity<span class="text-red-500">*</span></label>
            <div class="flex flex-col w-[60%] md:w-[50%]">
              <input
                type="number"
                id="quantity"
                class="line-field"
                v-model="meal.quantity"
                @keydown.enter.prevent
                @input="onInput"
                @keydown="onKeydown"
              />
              <span v-if="errors.quantity" class="error">{{ errors.quantity }}</span>
            </div>
          </div>
          <div class="form-group">
            <label for="originalPrice">Original Price<span class="text-red-500">*</span></label>
            <div class="flex flex-col w-[60%] md:w-[50%]">
              <input
                type="number"
                id="originalPrice"
                class="line-field"
                v-model="meal.original_price"
                @keydown.enter.prevent
                @input="onInput"
                @keydown="onKeydown"
                step="0.01"
              />
              <span v-if="errors.original_price" class="error">{{ errors.original_price }}</span>
            </div>
          </div>
          <div class="form-group">
            <label for="reducedPrice">Reduced Price<span class="text-red-500">*</span></label>
            <div class="flex flex-col w-[60%] md:w-[50%]">
              <input
                type="number"
                id="reducedPrice"
                class="line-field"
                v-model="meal.reduced_price"
                @keydown.enter.prevent
                @input="onInput"
                @keydown="onKeydown"
                step="0.01"
              />
              <span v-if="errors.reduced_price" class="error">{{ errors.reduced_price }}</span>
            </div>
          </div>
          <div class="form-group">
            <label for="ingredients">Ingredients<span class="text-red-500">*</span></label>
            <div class="flex flex-col w-[60%] md:w-[50%]">
              <input
                type="text"
                id="ingredients"
                class="line-field"
                v-model="meal.ingredients_allergens"
                @keydown.enter.prevent
              />
              <span v-if="errors.ingredients_allergens" class="error">
                {{ errors.ingredients_allergens }}
              </span>
            </div>
          </div>
          <div class="form-group">
            <label for="description">Description<span class="text-red-500">*</span></label>
            <div class="flex flex-col w-[60%] md:w-[50%]">
              <input
                type="text"
                id="description"
                class="line-field"
                v-model="meal.description"
                @keydown.enter.prevent
              />
              <span v-if="errors.description" class="error">
                {{ errors.description }}
              </span>
            </div>
          </div>
          <div class="form-group">
            <label for="pickupWindowHours"
              >Pickup Window Hours<span class="text-red-500">*</span></label
            >
            <div class="flex flex-col w-[60%] md:w-[50%]">
              <input
                type="number"
                id="pickupWindowHours"
                class="line-field"
                v-model="meal.pickup_window_hours"
                min="0"
                max="23"
                @keydown.enter.prevent
                @input="onInput"
                @keydown="onKeydown"
              />
              <span v-if="errors.pickup_window_hours" class="error">
                {{ errors.pickup_window_hours }}
              </span>
            </div>
          </div>
          <div class="form-group">
            <label for="pickupWindowMinutes"
              >Pickup Window Minutes<span class="text-red-500">*</span></label
            >
            <div class="flex flex-col w-[60%] md:w-[50%]">
              <input
                type="number"
                id="pickupWindowMinutes"
                class="line-field"
                v-model="meal.pickup_window_minutes"
                min="0"
                max="59"
                @keydown.enter.prevent
                @input="onInput"
                @keydown="onKeydown"
              />
              <span v-if="errors.pickup_window_minutes" class="error">
                {{ errors.pickup_window_minutes }}
              </span>
            </div>
          </div>
        </div>
        <div class="action-buttons">
          <button class="cancel-btn" @click.prevent="router.push('/')">Cancel</button>
          <button type="submit" class="save-btn">Save</button>
        </div>
      </form>
    </div>
  </div>
  <DeleteImageModal
    v-if="showDeleteModal"
    :image="imageToDelete"
    :imageDeleteError="imageError"
    @confirmDelete="confirmDeleteImage"
    @closeDeleteModal="closeDeleteModal"
  />
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '@/services/axiosInstance'
import DeleteImageModal from './DeleteImageModal.vue'
import Delete from '../../../assets/seller/editmeal/delete.svg'
import Multiselect from 'vue-multiselect'
import 'vue-multiselect/dist/vue-multiselect.css'
import MealInfo from '../../../components/seller/MealInfo.vue'
import { useToast } from 'vue-toastification'
import Loader from '../../../components/MyLoader.vue'
import { useNumberInput } from '../../../services/numberInputHandler'

export interface FormData {
  name: string
  category_id: number | null
  category: Category | null
  ingredients_allergens: string
  description: string
  original_price: number | null
  quantity: number | null
  reduced_price: number | null
  pickup_window_hours: number | null
  pickup_window_minutes: number | null
  expiry_time: string
  countdownTimer: string
  images_url: Array<{ id: number; image_url: string }>
  image_url?: string
}
interface Category {
  id: number
  name: string
}
const route = useRoute()
const router = useRouter()
const toast = useToast()
const { onInput, onKeydown } = useNumberInput()
const isLoading = ref(false)
const showDeleteModal = ref(false)
const imageToDelete = ref<number>()
const meal = ref<FormData>({
  name: '',
  category_id: null,
  category: null,
  ingredients_allergens: '',
  description: '',
  original_price: null,
  quantity: null,
  reduced_price: null,
  pickup_window_hours: null,
  pickup_window_minutes: null,
  images_url: [],
  expiry_time: '',
  countdownTimer: ''
})
const categories = ref<Category[]>([])
const categoryList = async () => {
  try {
    const response = await api.get('category')
    categories.value = response.data
  } catch (error) {
    console.error('Error fetching categories:', error)
    toast.error('Failed to load categories')
  }
}
const imageError = ref<string>()
const errors = reactive<Record<string, string>>({})
const fetchProductDetails = async () => {
  isLoading.value = true
  const productId = route.params.productId
  try {
    await categoryList()
    const response = await api.get(`/sellers/products/${productId}`)
    meal.value = { ...response.data }
    setCategoryById(meal.value.category_id)
  } catch (error) {
    console.error('Failed to fetch product data:', error)
  } finally {
    isLoading.value = false
  }
}
const setCategoryById = (categoryId: number | null) => {
  if (categoryId) {
    const selectedCategory = categories.value.find((category) => category.id === categoryId)
    meal.value.category = selectedCategory || null
  }
}
const imagePreviews = ref<string[]>([])
const formImages = ref<File[]>([])

const handleImageUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files) {
    const files = Array.from(target.files)
    const totalImages = imagePreviews.value.length + meal.value.images_url.length + files.length

    if (totalImages > 3) {
      toast.error('You can only upload a maximum of 3 images.')
      target.value = ''
      return
    }
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (e: ProgressEvent<FileReader>) => {
        if (e.target && e.target.result) {
          imagePreviews.value.push(e.target.result as string)
        }
      }
      reader.readAsDataURL(file)
    })
    formImages.value.push(...files)
  }
}

const removeImage = (index: number) => {
  imagePreviews.value.splice(index, 1)
  formImages.value.splice(index, 1)
}

const confirmDeleteImage = async (index: number) => {
  const image = meal.value.images_url[index]
  if (image && image.id) {
    try {
      await api.delete(`/products/image/${image.id}`)
      meal.value.images_url.splice(index, 1)
      closeDeleteModal()
    } catch (error: any) {
      if (error.response.data.message) {
        const backendError = error.response.data.message[0].constraints.avatars
        imageError.value = backendError
      } else {
        console.error('Error in editing Product', error)
        toast.error('Failed to edit this meal')
      }
    }
  } else {
    console.error('Image not found or invalid index')
  }
}

const saveMeal = async () => {
  Object.keys(errors).forEach((key) => {
    errors[key] = ''
  })
  meal.value.name = meal.value.name.trim()
  meal.value.ingredients_allergens = meal.value.ingredients_allergens.trim()
  meal.value.description = meal.value.description.trim()
  const totalImages = meal.value.images_url.length + formImages.value.length
  if (totalImages < 1) {
    toast.error('You must upload at least one image.')
    return
  }
  const productId = route.params.productId
  const formData = new FormData()

  for (const [key, value] of Object.entries(meal.value)) {
    if (key !== 'images_url' && key !== 'image_url' && key !== 'category') {
      formData.append(key, value as string | Blob)
    }
  }

  formImages.value.forEach((file) => {
    formData.append('avatars[]', file)
  })

  try {
    isLoading.value = true
    const response = await api.put(`/sellers/products/${productId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    toast.success('Meal edited successfully')
    const updatedMealData = response.data
    const updateEvent = new CustomEvent('updateMeal', { detail: updatedMealData })
    window.dispatchEvent(updateEvent)
    router.back()
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      const backendErrors = error.response.data.message
      backendErrors.forEach((err: any) => {
        errors[err.property] = err.message
      })
    } else {
      console.error('Error in editing Product', error)
      toast.error('Failed to edit this meal')
    }
  } finally {
    isLoading.value = false
  }
}
watch(
  meal,
  (newMeal) => {
    if (newMeal.category) {
      newMeal.category_id = newMeal.category.id
    } else {
      newMeal.category_id = null
    }
  },
  { deep: true }
)
const openDeleteModal = (index: number) => {
  imageToDelete.value = index
  showDeleteModal.value = true
}
const closeDeleteModal = () => {
  showDeleteModal.value = false
  imageToDelete.value = undefined
}
onMounted(() => {
  categoryList()
  fetchProductDetails()
})
</script>

<style scoped>
.wrapper {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #fff5f0;
}
.edit-meal-container {
  margin: 1.5rem auto;
  width: 70%;
  padding: 20px;
  font-family: Arial, sans-serif;
  height: 100%;
  background-color: #fff;
}

h2 {
  font-size: 1.7rem;
  margin-bottom: 1rem;
}
.form-group {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  justify-content: space-between;
}
label {
  margin-right: 10px;
  font-weight: bold;
  white-space: nowrap;
  color: #333;
}
.line-field {
  border: none;
  border-bottom: 1px solid #000;
  padding: 5px 0;
  width: 100%;
  box-sizing: border-box;
  font-size: 16px;
}
.line-field:focus {
  outline: none;
  border-bottom: 2px solid orange;
}
/* Hide arrows in WebKit browsers */
input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
small {
  color: #666;
  margin-left: 10px;
}
.error {
  color: red;
  font-size: 13px;
}
.action-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 2rem;
}
.save-btn,
.cancel-btn {
  padding: 5px 10px;
  border: none;
  cursor: pointer;
  font-size: 16px;
}
.save-btn {
  background-color: #ff6600;
  color: #fff;
}
.cancel-btn {
  background-color: #fff;
  color: #ff6600;
  border: 1px solid #ff6600;
}
.save-btn:hover,
.cancel-btn:hover {
  transform: scale(1.1);
}
.image-preview {
  position: relative;
  display: inline-block;
  margin-right: 10px;
}
.image-preview img {
  width: 100px;
  height: 100px;
  object-fit: cover;
}
.remove-image {
  position: absolute;
  top: 5px;
  right: 5px;
  background-color: rgba(255, 255, 255, 0.7);
  border: none;
  color: red;
  cursor: pointer;
}
@media (max-width: 768px) {
  .edit-meal-container {
    width: 100%;
  }
  .item-images {
    flex-direction: column;
  }
}
</style>
