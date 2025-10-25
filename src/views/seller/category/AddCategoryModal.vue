<template>
  <div class="fixed inset-0 z-50 bg-gray-600 bg-opacity-50 flex items-center justify-center">
    <form class="bg-white px-12 py-8 md:p-8 md:w-[40%] rounded shadow-md" @submit="addCategory">
      <h2 class="text-xl mb-4">Add New Category</h2>
      <input
        v-model="newCategoryName"
        type="text"
        placeholder="Category Name"
        class="border border-gray-500 p-2 w-full mb-4"
        name="name"
      />
      <p v-if="errorMessages.name" class="text-red-500 text-xs">
        {{ errorMessages.name}}
      </p>
      <div class="flex justify-end gap-2 mt-4">
        <button class="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded">Add</button>
        <button type="button" @click="closeModal" class="bg-gray-500 hover:bg-gray-700 text-white px-4 py-2 rounded">
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from 'vue-toastification';
import api from '../../../services/axiosInstance'

const toast= useToast()
const newCategoryName = ref<string>('')
const errorMessages = ref<{ [key: string]: string }>({})
const emit = defineEmits(['close', 'categoryAdded'])

const addCategory = async (e: Event) => {
  e.preventDefault()
  try {
    await api.post(
      'sellers/categories',
      { name: capitalizeFirstLetter(newCategoryName.value.trim()) }
    )
    emit('categoryAdded')
    toast.success('Category added successfully')
    closeModal();
  } catch (error: any) {
    if (error.response && error.response.status === 422) {
      error.response.data.message.forEach((item: any) => {
        errorMessages.value[item.property] = item.message
      })
    } else {
      console.error('Error adding category:', error)
      errorMessages.value['general'] = 'Error adding category'
    }
  }
}

function capitalizeFirstLetter(word:string) {
  if (!word) return ''; 
  return word.charAt(0).toUpperCase() + word.slice(1);
}

const closeModal = () => {
  emit('close')
}
</script>

<style scoped></style>
