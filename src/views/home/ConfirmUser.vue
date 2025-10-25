<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
import Arrow from '../../assets/arrow.svg'
</script>

<template>
  <div
    class="w-full bg-[#FFF5F0] h-[810px] lg:h-[664px] 2xl:h-[868px] flex items-center justify-center"
  >
    <div
      class="w-5/6 lg:w-1/3 h-2/3 shadow-lg border-[1px] flex items-center flex-col justify-center gap-2 p-3 bg-white"
    >
      <h1 class="text-sm lg:text-xl font-bold text-[#01696E]">
        Confirmation link has been sent to your email.
      </h1>
      <h1 class="text-md font-medium text-[#01696E]">Please click on it to confirm your email.</h1>
      <div class="flex items-center justify-center mt-3">
        <button
          class="bg-slate-700 hover:bg-slate-800 flex items-center justify-center text-white rounded-md text-sm p-2 w-24"
          @click="router.push('sign-in')"
        >
          Sign in
          <Arrow class="inline h-4 w-4 ml-2" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
