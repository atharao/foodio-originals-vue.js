<template>
  <div v-if="isLoading" class="fixed inset-0 flex justify-center items-center z-50 bg-gray-200 bg-opacity-75">
    <Loader />
  </div>
  <div v-else class="p-4 md:p-10 h-[calc(100vh-83px)]">
    <div class="bg-white relative flex flex-wrap items-center justify-center md:px-10">
      <!-- <button
        class="absolute top-4 left-4 bg-[#FF7629] hover:bg-[#ed7629] px-2 py-1 text-white rounded flex gap-1 items-center sm: z-10"
        @click="backToDashBoard"
        type="button"
      >
        <Back />
        Back
      </button> -->
      <div
        class="container lg:w-2/5 xl:w-2/5 sm:w-full md:w-3/6 bg-white shadow-lg transform duration-200 easy-in-out rounded mt-20 md:mt-4 my-4"
      >
        <div
          class="h-52 overflow-hidden relative flex justify-center border-b-2 border-black-300 bg-orange-200 rounded"
          :class="{ newheight: userRole === injectedConstants!.BUYER_ROLE }"
        >
          <img
            v-if="userRole === injectedConstants!.SELLER_ROLE"
            class="w-full h-full bg-white"
            :src="user.business_avatar || defaultBusinessLogo"
            alt=""
          />
        </div>
        <div class="flex justify-center px-5 -mt-12">
          <img
            class="h-32 w-32 bg-white p-2 rounded-full object-cover z-10 ring-1 ring-[#ff6600]"
            :class="{ newHeightBuyer: userRole === injectedConstants!.BUYER_ROLE }"
            :src="user.avatar || defaultProfilePic"
            alt=""
          />
        </div>
        <div class="">
          <div class="text-center px-4 md:px-14">
            <h2 class="text-gray-800 text-3xl font-bold pt-2 capitalize">{{ user.name }}</h2>
            <p class="text-gray-400 mt-2 capitalize">{{ user.role }}</p>
            <p
              v-if="userRole === injectedConstants!.SELLER_ROLE && user.business_name != undefined"
              class="text-gray-400 mt-2"
            >
              {{ user.business_name }}
            </p>
            <p class="mt-2 text-gray-500 text-md flex justify-center break-words">
              {{ user.email }}
            </p>
            <p class="mt-2 text-gray-500 text-md flex justify-center gap-1">
              <Mobile />
              {{ user.phone_number }}
            </p>
            <p class="my-2 text-gray-500 text-md flex gap-1 justify-center">
              <Location />
              {{ user.address }}
            </p>
          </div>
          <hr class="mt-6" />
          <div class="flex bg-gray-50 items-center justify-center border-2 rounded">
            <div
              class="text-center md:w-1/2 p-4 bg-gray-200 hover:bg-gray-300 cursor-pointer flex gap-2 items-center justify-center"
              @click="moveToEditProfile"
            >
              <Pencil class="fill-[#ff6600]" />
              <p class="text-[#ff6600] font-bold text-xl">Edit Profile</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { inject, onBeforeMount } from 'vue'
import Pencil from '../../assets/profile/pencil-edit-button.svg'
import Location from '../../assets/seller/addproduct/locationpin.svg'
import Mobile from '@/assets/profile/mobile.svg'
// import Back from '../../assets/profile/back.svg'
import defaultProfilePic from '../../assets/profile/profile_pic.png'
import defaultBusinessLogo from '../../assets/profile/business_placeholder.png'
import { useRouter } from 'vue-router'
import type { globalConstants } from '@/constants'
import Loader from '../MyLoader.vue'
import { user, isLoading, initUserDetails, isProfileComplete } from './store/userStore'

const router = useRouter()
onBeforeMount(async () => { 
  await initUserDetails()
})

const injectedConstants = inject<typeof globalConstants>('globalConstants')

const userRole = localStorage.getItem('userRole')
if (userRole === injectedConstants!.SELLER_ROLE && !isProfileComplete.value) {
  router.push('/seller/profile')
}
// const backToDashBoard = () => {
//   router.push('./')
// }

const moveToEditProfile = () => {
  if (userRole === injectedConstants!.BUYER_ROLE) {
    router.push('/buyer/profile/edit')
  } else if (userRole === injectedConstants!.SELLER_ROLE) {
    router.push('/seller/profile/edit')
  }
}
</script>
<style scoped>
.break-words {
  word-break: break-all;
}
.newheight {
  height: 5rem;
  background: #fff5f0;
  border-radius: 2px;
}
.newHeightBuyer {
  height: 10rem;
  width: 10rem;
}
</style>
