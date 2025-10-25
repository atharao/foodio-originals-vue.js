<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps({
  productId: Number,
  terms: Boolean
})

const termsAndConditions = ref<boolean>(false)
const error = ref<string>()
const emit = defineEmits(['confirmDelete', 'closeDeleteModal'])

const confirmChanges = () => {
  if (props.terms === true) {
    if (termsAndConditions.value) {
      emit('confirmDelete', props.productId)
    } else {
      error.value = 'Please read terms and conditions before proceeding.'
    }
  } else {
    emit('confirmDelete', props.productId)
  }
}

const cancelDelete = () => {
  emit('closeDeleteModal')
}
</script>
<template>
  <div
    class="inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center w-[650px] h-60 relative"
  >
    <div
      class="bg-white p-8 shadow-lg flex flex-col gap-4 items-center justify-evenly h-full w-full"
    >
      <h1 class="text-[#04292A] text-2xl font-medium">
        Are you sure you want to delete this meal?
      </h1>
      <label
        class="inline-flex items-center gap-2 md:gap-3 font-medium text-sm"
        v-if="props.terms === true"
      >
        <input
          type="checkbox"
          class="form-checkbox h-3 w-3 text-[#04292A]"
          v-model="termsAndConditions"
        />

        <span class="ml-2 text-gray-700 italic text-xs"
          >Please make sure you have read the Terms and Conditions before proceeding.</span
        >
        <p class="absolute md:left-28 left-11 text-xl text-red-500">*</p>
      </label>
      <p class="text-red-500 text-xs" v-if="error">{{ error }}</p>
      <div class="flex justify-center gap-4">
        <button class="bg-[#FF7629] text-white text-center w-32 h-10" @click="confirmChanges">
          Confirm
        </button>
        <button
          class="bg-white text-[#FF7629] text-center w-32 h-10 border-2 border-[#FF7629]"
          @click="cancelDelete"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
