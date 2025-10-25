<script setup lang="ts">
import { ref } from 'vue'
import defaultBusinessLogo from '@/assets/profile/business_placeholder.png'
import type { User } from '../../types/UserInterface'
const props = defineProps<{
  errors: Record<string, string>
}>()
const editUser = defineModel<User>('editUser')
const businessLogoInput = ref<HTMLInputElement | null>(null)
const triggerBusinessLogoInput = () => {
  businessLogoInput.value?.click()
}
const handleBusinessLogoChange = (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (file) {
    editUser.value!.BusinessLogo = file
    const reader = new FileReader()
    reader.onload = (e) => {
      if (e.target?.result) {
        const result = e.target.result as string | ArrayBuffer
        if (typeof result === 'string') {
          editUser.value!.business_avatar = result
        } else {
          const blob = new Blob([result])
          editUser.value!.business_avatar = URL.createObjectURL(blob)
        }
      }
    }
    reader.readAsDataURL(file)
  }
}
</script>
<template>
  <div class="w-full mt-8 md:w-[80%] sm:rounded-lg shadow-lg border-[1px] bg-white">
    <div class="px-6 pb-8 mt-8 sm:rounded-lg">
      <h2 class="text-2xl font-bold sm:text-xl">Edit Business Profile</h2>
      <div class="grid max-w-2xl mx-auto mt-8">
        <div class="flex flex-col items-center space-y-5 sm:flex-row sm:space-y-0">
          <img
            class="object-cover w-40 h-40 p-1 rounded-full ring-2 ring-indigo-300 dark:ring-indigo-500"
            :src="editUser?.business_avatar || defaultBusinessLogo"
            alt=""
          />
          <div class="flex flex-col space-y-2 sm:ml-8">
            <div class="flex">
            <button
              type="button"
              class="py-1 px-2 text-base font-medium text-white focus:outline-none bg-[#2563eb] rounded-lg border border-indigo-200 hover:bg-indigo-700 focus:z-10 focus:ring-4 focus:ring-indigo-200"
              @click="triggerBusinessLogoInput"
            >
              <p v-if="editUser?.business_avatar">Update Logo</p>
              <p v-else>Upload Logo</p>
            </button>
            <span v-if="!editUser?.business_avatar" class="text-red-500">*</span>
            </div>
            <input
              type="file"
              ref="businessLogoInput"
              @change="handleBusinessLogoChange"
              class="hidden"
            />
            <span v-if="props.errors.business_avatar" class="text-red-500 text-xs">{{
              props.errors.business_avatar
            }}</span>
          </div>
        </div>
        <div class="mt-4 sm:mt-14 text-[#202142] flex flex-col justify-center gap-2">
          <div>
            <div class="flex-col items-center gap-3">
              <label for="business">Business Name<span class="text-red-500">*</span></label>
              <input
                type="text"
                id="business"
                class="bg-indigo-50 border border-indigo-300 text-indigo-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 mt-2"
                placeholder="Your business name"
                v-model="editUser!.business_name"
              />
            </div>
            <span v-if="props.errors.business_name" class="text-red-500 text-xs">{{
              props.errors.business_name
            }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
