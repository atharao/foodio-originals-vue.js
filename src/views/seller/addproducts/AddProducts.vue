<template>
  <div class="wrapper">
    <div
      v-if="isLoading"
      class="fixed inset-0 flex justify-center items-center z-50 bg-gray-200 bg-opacity-75"
    >
      <Loader />
    </div>
    <div v-else class="add-product-container">
      <h2 class="text-[#FF7629] font-bold">Add New Item</h2>
      <form @submit.prevent="submitForm">
        <div class="container">
          <div class="section">
            <img class="svg" src="../../../assets/seller/addproduct/Book icon.svg" alt="" />

            <label for="category">Choose Your Category<span class="text-red-500">*</span> </label
            ><br />
            <div class="card flex-col justify-center">
              <Multiselect
                v-model="selectedCategory"
                :options="categories"
                label="name"
                track-by="id"
                :searchable="true"
                :close-on-select="true"
                placeholder="Choose a category"
                :max-height="250"
                class="w-full border border-black-400"
              />
              <span v-if="errors.category_id" class="error">{{ errors.category_id }}</span>
            </div>
          </div>
          <div class="section">
            <img class="svg" src="../../../assets/seller/addproduct/Edit icon.svg" alt="" />
            <h3 class="underline text-xl font-bold text-[#ff6600] mb-4">Enter Details</h3>
            <div class="form-group">
              <label for="name">Name<span class="text-red-500">*</span></label>
              <div class="sub-form">
                <input type="text" id="name" v-model="form.name" @keydown.enter.prevent />
                <span v-if="errors.name" class="error">{{ errors.name }}</span>
              </div>
            </div>
            <div class="form-group">
              <label for="images"
                >Item Images<span class="text-red-500">*</span>
                <p class="text-sm">(max 3)</p></label
              >
              <div class="sub-form">
                <input
                  type="file"
                  id="images"
                  v-if="imagePreviews.length < 3"
                  @change="handleImageUpload"
                  multiple
                />
                <div class="item-images pt-2" v-if="imagePreviews.length > 0">
                  <div class="image-preview" v-for="(image, index) in imagePreviews" :key="index">
                    <img :src="image" alt="" />
                    <button type="button" class="remove-image" @click="removeImage(index)">
                      X
                    </button>
                  </div>
                </div>
                <span v-if="errors.avatars" class="error">{{ errors.avatars }}</span>
              </div>
            </div>
            <div class="form-group" id="ingredients">
              <label for="ingredient">Ingredients<span class="text-red-500">*</span></label>
              <div class="sub-form">
                <input
                  id="ingredient"
                  type="text"
                  class="h-10"
                  v-model="form.ingredients_allergens"
                  placeholder="e.g. cheese, veggies, ..."
                  @keydown.enter.prevent
                />
                <span v-if="errors.ingredients_allergens" class="error">
                  {{ errors.ingredients_allergens }}
                </span>
              </div>
            </div>
            <div class="form-group" id="ingredients">
              <label for="description">Description<span class="text-red-500">*</span></label>
              <div class="sub-form">
                <input
                  id="description"
                  type="text"
                  class="h-10"
                  v-model="form.description"
                  @keydown.enter.prevent
                />
                <span v-if="errors.description" class="error">
                  {{ errors.description }}
                </span>
              </div>
            </div>
            <div class="form-group">
              <label for="quantity">Quantity<span class="text-red-500">*</span></label>
              <div class="sub-form">
                <input
                  type="number"
                  id="quantity"
                  v-model="form.quantity"
                  @keydown.enter.prevent
                  @input="onInput"
                  @keydown="onKeydown"
                />
                <span v-if="errors.quantity" class="error">{{ errors.quantity }}</span>
              </div>
            </div>
            <div class="form-group">
              <label for="originalPrice">Original Price<span class="text-red-500">*</span></label>
              <div class="sub-form">
                <input
                  type="number"
                  id="originalPrice"
                  v-model="form.original_price"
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
              <div class="sub-form">
                <input
                  type="number"
                  id="reducedPrice"
                  v-model="form.reduced_price"
                  @keydown.enter.prevent
                  @input="onInput"
                  @keydown="onKeydown"
                  step="0.01"
                />
                <span v-if="errors.reduced_price" class="error">{{ errors.reduced_price }}</span>
              </div>
            </div>
            <div class="form-group">
              <label for="pickupWindowHours"
                >Pickup Window Hours<span class="text-red-500">*</span></label
              >
              <div class="sub-form">
                <input
                  type="number"
                  id="pickupWindowHours"
                  v-model="form.pickup_window_hours"
                  @keydown.enter.prevent
                  @input="onInput"
                  @keydown="onKeydown"
                  min="0"
                  max="23"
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
              <div class="sub-form">
                <input
                  type="number"
                  id="pickupWindowMinutes"
                  v-model="form.pickup_window_minutes"
                  @keydown.enter.prevent
                  @input="onInput"
                  @keydown="onKeydown"
                  min="0"
                  max="59"
                />
                <span v-if="errors.pickup_window_minutes" class="error">
                  {{ errors.pickup_window_minutes }}
                </span>
              </div>
            </div>
          </div>
          <div class="button-group">
            <button class="cancel-button" @click.prevent="router.push('/')">Cancel</button>
            <button type="submit" class="next-button">Next</button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import Multiselect from 'vue-multiselect'
import 'vue-multiselect/dist/vue-multiselect.css'
import api from '../../../services/axiosInstance'
import { useToast } from 'vue-toastification'
import router from '@/router'
import Loader from '../../../components/MyLoader.vue'
import { useNumberInput } from '../../../services/numberInputHandler'

interface FormData {
  name: string
  category_id: number | null
  ingredients_allergens: string
  description: string
  original_price: number | null
  quantity: number | null
  reduced_price: number | null
  pickup_window_hours: number | null
  pickup_window_minutes: number | null
}
export interface Category {
  id: number
  name: string
}
const toast = useToast()
const isLoading = ref(false)
const selectedCategory = ref<Category | null>(null)
const categories = ref<Category[]>([])
const errors = reactive<Record<string, string>>({})
const { onInput, onKeydown } = useNumberInput()

const categoryList = async () => {
  try {
    const response = await api.get('category')
    categories.value = response.data
    return response.data
  } catch (error) {
    console.error('Error fetching categories:', error)
    toast.error('Failed to load categories')
    throw error
  }
}

onMounted(() => {
  categoryList()
})

let form = reactive<FormData>({
  name: '',
  category_id: null,
  ingredients_allergens: '',
  description: '',
  original_price: null,
  quantity: null,
  reduced_price: null,
  pickup_window_hours: null,
  pickup_window_minutes: null
})

const imagePreviews = ref<string[]>([])
const formImages = ref<File[]>([])

const handleImageUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files) {
    const files = Array.from(target.files)
    const totalImages = imagePreviews.value.length + files.length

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

const submitForm = async () => {
  try {
    Object.keys(errors).forEach((key) => {
      errors[key] = ''
    })
    isLoading.value = true
    let formData = new FormData()
    formData.append('name', form.name.trim())
    if (selectedCategory.value) {
      formData.append('category_id', selectedCategory.value.id.toString())
    }
    formData.append('ingredients_allergens', form.ingredients_allergens.trim())
    formData.append('description', form.description.trim())
    if (form.original_price !== null) {
      formData.append('original_price', form.original_price.toString())
    }
    if (form.quantity !== null) {
      formData.append('quantity', form.quantity.toString())
    }
    if (form.reduced_price !== null) {
      formData.append('reduced_price', form.reduced_price.toString())
    }
    if (form.pickup_window_hours !== null) {
      formData.append('pickup_window_hours', form.pickup_window_hours.toString())
    }
    if (form.pickup_window_minutes !== null) {
      formData.append('pickup_window_minutes', form.pickup_window_minutes.toString())
    }
    formImages.value.forEach((image) => {
      formData.append('avatars', image)
    })
    await api.post('sellers/products', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    toast.success('Item added successfully')
    router.push('my-shop')
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      const backendErrors = error.response.data.message
      backendErrors.forEach((err: any) => {
        errors[err.property] = err.message
      })
    } else {
      console.error('Error in adding new Products', error)
      toast.error('Failed to add new item')
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.wrapper {
  height: 100%;
  display: flex;
}
.add-product-container {
  margin: 1rem auto;
  width: 60vw;
  padding-top: 2rem;
  padding-left: 4rem;
  position: relative;
  background-color: #fff;
}
.wrapper h2 {
  font-size: 1.7rem;
  padding-left: 20px;
}
.container {
  padding: 20px;
  width: 100%;
  margin: 0 auto;
  font-family: Arial, sans-serif;
}
.section .svg {
  position: absolute;
  left: 2rem;
}
.section {
  margin-bottom: 20px;
}
.section label {
  font-size: 1.2em;
  color: #333;
}
/* .section h3 {
  font-size: 1.4em;
  margin-top: 3px;
} */
.section select {
  width: 100%;
  border-bottom: 1px solid #ccc;
  outline: none;
}
.category-select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.food-items {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 0.7rem;
}
.food-item {
  width: 45%;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 10px;
}
.food-item input {
  margin-right: 10px;
}
.food-item img {
  border: 1px solid black;
  height: 6rem;
  width: 6rem;
}
.food-item label {
  font-size: 0.9rem;
  font-weight: 550;
}
.form-group {
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
#ingredients {
  align-items: center;
}
.form-group label {
  margin-bottom: 5px;
  color: #333;
}
.form-group .sub-form {
  width: 60%;
  padding: 8px;
}
.sub-form input,
textarea {
  width: 100%;
  border-bottom: 1px solid black;
  outline: none;
}
/* Hide arrows in WebKit browsers */
input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.sub-form input:focus,
textarea:focus {
  outline: none;
  border-bottom: 2px solid orange;
}
.error {
  color: red;
  font-size: 13px;
}
.button-group {
  display: flex;
  justify-content: space-between;
}
.next-button,
.cancel-button {
  padding: 7px 20px;
  border: none;
  cursor: pointer;
  border-radius: 4px;
}
.next-button {
  background-color: #ff7629;
  color: white;
}
.next-button:hover,
.cancel-button:hover {
  transform: scale(1.1);
}
.cancel-button {
  background-color: #ccc;
  color: #333;
}
.item-images {
  display: flex;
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
  .add-product-container {
    width: 100%;
    padding-left: 2rem;
  }
  .item-images {
    flex-direction: column;
  }
  .section .svg {
    left: 1rem;
  }
  /* .form-group{
    flex-direction: column;
  } */
}
</style>
