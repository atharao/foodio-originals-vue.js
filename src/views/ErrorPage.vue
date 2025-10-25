<template>
  <div class="error-page flex flex-col items-center justify-center h-screen">
    <h1 class="text-4xl md:text-6xl text-red-500 font-bold mb-4">404 - Page Not Found</h1>
    <p class="text-lg md:text-xl text-gray-800 mb-8">
      Sorry, the page you are looking for does not exist.
    </p>
    <button class="text-blue-500 hover:underline hover:text-red-500" @click="previousPath">
      Go back
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

function previousPath() {
  router.back()
}
</script>

<style scoped></style>
