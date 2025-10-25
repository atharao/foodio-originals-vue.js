<script setup lang="ts">
import { ref } from 'vue'
import Person from '@/assets/profile/person.svg'
import Mobile from '@/assets/profile/mobile.svg'
import defaultProfilePic from '@/assets/profile/profile_pic.png'
import type { User } from '../../types/UserInterface'
import { useNumberInput } from '../../services/numberInputHandler'
const props = defineProps<{
  errors: Record<string, string>
}>()
 const { onInput, onKeydown } = useNumberInput();
const editUser = defineModel<User>('editUser')
const profilePicInput = ref<HTMLInputElement | null>(null)
const triggerProfilePicInput = () => {
  profilePicInput.value?.click()
}
const handleProfilePicChange = (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (file) {
    editUser.value!.profilePic = file
    const reader = new FileReader()
    reader.onload = (e) => {
      if (e.target?.result) {
        const result = e.target.result as string | ArrayBuffer
        if (typeof result === 'string') {
          editUser.value!.avatar = result
        } else {
          const blob = new Blob([result])
          editUser.value!.avatar = URL.createObjectURL(blob)
        }
      }
    }
    reader.readAsDataURL(file)
  }
}
</script>
<template>
  <div class="w-full mt-8 md:w-[80%] sm:rounded-lg shadow-lg border-[1px] bg-white">
    <div class="px-6 mt-8 sm:rounded-lg">
      <h2 class="text-2xl font-bold sm:text-xl">Edit User Profile</h2>
      <div class="grid max-w-2xl mx-auto mt-8 mb-4">
        <div class="flex flex-col items-center space-y-5 sm:flex-row sm:space-y-0">
          <img
            class="object-cover w-40 h-40 p-1 rounded-full ring-2 ring-indigo-300 dark:ring-indigo-500"
            :src="editUser?.avatar || defaultProfilePic"
            alt=""
          />
          <div class="flex flex-col space-y-2 sm:ml-8">
            <div>
              <button
                type="button"
                class="py-1 px-2 mb-4 text-base font-medium text-white focus:outline-none bg-[#2563eb] rounded-lg border border-indigo-200 hover:bg-indigo-700 focus:z-10 focus:ring-4 focus:ring-indigo-200"
                @click="triggerProfilePicInput"
              >
                <p v-if="editUser?.avatar">Update Profile Image</p>
                <p v-else>Upload Profile Image</p>
              </button>
            </div>
            <input
              type="file"
              ref="profilePicInput"
              @change="handleProfilePicChange"
              class="hidden"
            />
            <span v-if="props.errors.avatar" class="text-red-500 text-xs">{{
              props.errors.avatar
            }}</span>
          </div>
        </div>
        <div class="sm:mt-12 text-[#202142] flex flex-col justify-center gap-2">
          <div class="mb-2">
            <div class="flex items-center gap-2">
              <div class="flex"><Person class="h-6 w-6" /><span class="text-red-500">*</span></div>
              <input
                type="text"
                id="name"
                class="bg-indigo-50 border border-indigo-300 text-indigo-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                placeholder="Your name"
                v-model="editUser!.name"
              />
            </div>
            <span v-if="props.errors.name" class="text-red-500 text-xs ml-10">{{
              props.errors.name
            }}</span>
          </div>
          <div class="">
            <div class="flex items-center gap-2">
              <div class="flex">
                <Mobile class="h-6 w-6" /><span class="text-red-500 mb-0">*</span>
              </div>
              <input
                type="number"
                id="inputBox"
                class="bg-indigo-50 border border-indigo-300 text-indigo-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                placeholder="Your contact number"
                v-model="editUser!.phone_number"
                @input="onInput"
                @keydown="onKeydown"
              />
            </div>
            <span v-if="props.errors.phone_number" class="text-red-500 text-xs ml-10">{{
              props.errors.phone_number
            }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
/* Hide arrows in WebKit browsers */
input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
