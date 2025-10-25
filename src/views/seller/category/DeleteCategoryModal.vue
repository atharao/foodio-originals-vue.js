<script setup lang="ts">
const props = defineProps({
  categoryId: Number, 
  error: String
})
const emit = defineEmits(['confirmDelete', 'closeDeleteModal'])

const confirmChanges = () =>{
    emit('confirmDelete', props.categoryId)
}

const cancelDelete = () => {
  emit('closeDeleteModal')
}
</script>
<template>
  <div
    class="fixed inset-0 z-50 bg-gray-600 bg-opacity-50 flex items-center justify-center"
  >
    <div
      class="bg-white px-4 py-8 md:px-8 md:py-12 rounded shadow-lg flex flex-col gap-4 items-center justify-evenly"
    >
      <h1 class="text-[#04292A] md:text-2xl font-medium">
        Are you sure you want to delete this Category?
      </h1>
      <span class="text-red-500 text-sm">{{ error }}</span>
      
      <div class="flex justify-center gap-4">
        <button class="bg-[#FF7629] hover:bg-[#f5610c] text-white text-center px-4 py-2" @click="confirmChanges">
          Confirm
        </button>
        <button
          class="bg-white hover:bg-gray-100 text-[#FF7629] text-center border-2 border-[#FF7629] px-4 py-2"
          @click="cancelDelete"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>