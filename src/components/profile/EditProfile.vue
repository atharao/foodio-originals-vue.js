<script setup lang="ts">
import { ref, computed, reactive, inject, watch } from 'vue'
import { useRouter } from 'vue-router'
import { updateUserProfile } from '@/services/profile'
import UserProfile from './UserProfile.vue'
import LocationProfile from '../seller/changelocation/ChangeLocation.vue'
import BusinessProfile from './BusinessProfile.vue'
import Location from '../../assets/seller/addproduct/locationpin.svg'
import Person from '../../assets/header/profile.svg'
import Business from '../../assets/profile/business.svg'
import type { globalConstants } from '@/constants'
import { useToast } from 'vue-toastification'
import Loader from '../MyLoader.vue'
import { user } from './store/userStore'

const toast = useToast()
const isLoading = ref(false)
const errors = reactive<Record<string, string>>({})
const router = useRouter()
const activeTab = ref('userprofile')

const injectedConstants = inject<typeof globalConstants>('globalConstants')

const activeComponent = computed(() => {
  if (activeTab.value === 'userprofile') {
    return UserProfile
  } else if (activeTab.value === 'location') {
    return LocationProfile
  } else {
    return BusinessProfile
  }
})
const saveProfile = async () => {
  if (!editUser.value) return
  isLoading.value = true
  try {
    editUser.value.name= editUser.value.name.trim()
    // editUser.value.business_name= editUser.value.business_name!.trim()
    const updatedProfile = { ...editUser.value }
    Object.keys(errors).forEach((key) => {
      errors[key] = ''
    })

    await updateUserProfile(updatedProfile)
    toast.success('Profile updated successfully')
    backToProfile()
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      const validationErrors = error.response.data.message
      const tabsWithErrors: Set<string> = new Set()

      validationErrors.forEach((err: { property: string; message: string }) => {
        errors[err.property] = err.message
        if (['name', 'phone_number', 'avatar'].includes(err.property)) {
          tabsWithErrors.add('userprofile')
        } else if (['latitude', 'longitude', 'address'].includes(err.property)) {
          tabsWithErrors.add('location')
        } else if (
          ['business_name', 'business_avatar'].includes(err.property) &&
          userRole === injectedConstants!.SELLER_ROLE
        ) {
          tabsWithErrors.add('business')
        }
      })

      if (tabsWithErrors.has('userprofile')) {
        activeTab.value = 'userprofile'
      } else if (tabsWithErrors.has('location')) {
        activeTab.value = 'location'
      } else if (tabsWithErrors.has('business')) {
        activeTab.value = 'business'
      }
    } else {
      console.error('An unexpected error occurred:', error)
    }
    toast.error('Failed to update profile')
  }
  finally{
    isLoading.value = false
  }
}

const userRole = localStorage.getItem('userRole')
const backToProfile = () => {
  if (userRole === injectedConstants!.BUYER_ROLE) {
    router.push('/buyer/profile')
  } else if (userRole === injectedConstants!.SELLER_ROLE) {
    router.push('/seller/profile')
  }
}
const previousTab= () => {
  if(activeTab.value=== 'location'){
    activateTab('userprofile')
  }
  else if(activeTab.value=== 'business'){
    activateTab('location')
  }
}
const nextTab = () => {
  if (activeTab.value === 'userprofile') {
    activateTab('location')
  } else if (activeTab.value === 'location') {
    activateTab('business')
  } else {
    saveProfile()
  }
}
const activateTab = (tab: string) => {
  activeTab.value = tab
}

const editUser = ref({ ...user })

watch(
  user,
  (user) => {
    editUser.value = { ...user }
  },
  { deep: true }
)
</script>
<template>
  <div v-if="isLoading" class="fixed inset-0 flex justify-center items-center z-50 bg-gray-200 bg-opacity-75">
    <Loader />
  </div>
  <div v-else class="p-2 md:p-10">
    <div class="w-full bg-[#fff] pb-1 flex flex-col gap-10">
      <div
        class="flex flex-col md:flex-row h-[85%] justify-center pt-4 md:gap-12 px-3 lg:px-12 text-[#161931]"
      >
        <div class="w-full md:w-1/4 border-2 mt-8 p-4 shadow-md">
          <ul class="list-none flex md:flex-col md:gap-4">
            <li
              @click="activeTab = 'userprofile'"
              :class="{ ' text-blue-600 bg-blue-100': activeTab === 'userprofile' }"
              class="flex gap-1 item-center flex-1 text-center md:text-left hover:bg-slate-200 font-bold"
            >
              <Person class="" />
              <p class="text-xs md:text-lg">User Profile</p>
            </li>
            <li
              @click="activeTab = 'location'"
              :class="{ ' text-blue-600 bg-blue-100': activeTab === 'location' }"
              class="flex gap-1 item-center flex-1 text-center md:text-left hover:bg-slate-200 font-bold"
            >
              <Location class="h-6 w-6" />
              <p class="text-xs md:text-lg">Location</p>
            </li>
            <li
              v-if="user!.role === 'seller'"
              @click="activeTab = 'business'"
              :class="{ ' text-blue-600 bg-blue-100': activeTab === 'business' }"
              class="flex gap-1 item-center flex-1 text-center md:text-left hover:bg-slate-200 font-bold"
            >
              <Business class="" />
              <p class="text-xs md:text-lg">Business Details</p>
            </li>
          </ul>
        </div>

        <div class="w-full md:w-3/4">
          <component :is="activeComponent" v-model:editUser="editUser" :errors="errors" />
        </div>
      </div>
      <div class="flex justify-center gap-4">
        <button
        v-if="activeTab === 'userprofile'"
          type="button"
          class="text-white bg-red-700 hover:bg-red-800 font-medium rounded-lg text-sm w-full sm:w-auto px-4 py-2.4 text-center"
          @click="backToProfile"
        >
          Cancel
        </button>
        <button
        v-else
          type="button"
          class="text-white bg-blue-400 hover:bg-blue-500 font-medium rounded-lg text-sm w-full sm:w-auto px-4 py-2.4 text-center"
          @click="previousTab"
        >
          Previous
        </button>
        <button
          v-if="
            activeTab === 'userprofile' || (user!.role === 'seller' && activeTab === 'location')
          "
          type="button"
          class="text-white bg-orange-500 hover:bg-orange-600 font-medium rounded-lg text-sm w-full sm:w-auto px-4 py-2 text-center"
          @click="nextTab"
        >
          Next
        </button>
        <button
          v-else
          type="button"
          class="text-white bg-green-700 hover:bg-green-800 focus:ring-4 font-medium rounded-lg text-sm w-full sm:w-auto px-4 py-2 text-center"
          @click="saveProfile"
        >
          Save
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
ul li {
  cursor: pointer;
  padding: 10px;
  transition: all 0.3s ease;
}
ul li.text-blue-600 {
  border-bottom: 2px solid #2563eb;
}
</style>
