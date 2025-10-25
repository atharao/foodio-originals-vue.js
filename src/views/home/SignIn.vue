<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { signin } from '../../services/home/signIn'
import type { SigninData, SigninError } from '../../services/home/signIn'
import Mail from '../../assets/signup/Mail.svg'
import Password from '../../assets/signup/password.svg'
import { initUserDetails, user } from '../../components/profile/store/userStore'
import api from '../../services/axiosInstance'

const router = useRouter()
const toast = useToast()

const BUYER_ROLE = 'buyer'
const SELLER_ROLE = 'seller'

const email = ref<string>('')
const password = ref<string>('')
const loading = ref<boolean>(false)
const errors = ref<any>({})
const token = ref<string | null>(null)
const currentUser = ref()

async function signIn() {
  errors.value = {}
  loading.value = true

  const signinData: SigninData = {
    email: email.value,
    password: password.value
  }

  try {
    token.value = await signin(signinData)
    localStorage.setItem('user', token.value)
    const response = await api.get('user/current-user', {
      headers: {
        Authorization: `Bearer ${token.value}`
      }
    })
    currentUser.value = response.data
    toast.success('Sign in successful!')
    localStorage.setItem('userRole', currentUser.value.role.role)
      await initUserDetails()

    if (currentUser.value.role.role === BUYER_ROLE) {
      if(!user.address){
        router.push('/buyer/profile/edit')        
      }
      else {
        router.push('/buyer/home')
      }
    } else if (currentUser.value.role.role === SELLER_ROLE) {
     
      if(!user.address && !user.business_avatar && !user.business_name){
        router.push('/seller/profile/edit')        
      }
      else {
        router.push('/seller/dashboard')
      }
    }
  } catch (error) {
    const signinError = error as SigninError
    if (signinError.credential) {
      errors.value.credential = signinError.credential.join('; ')
    }
    if (signinError.email) {
      errors.value.email = signinError.email.join('; ')
    }
    if (signinError.password) {
      errors.value.password = signinError.password.join('; ')
    }
  } finally {
    loading.value = false
  }
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    signIn()
  }
}
onMounted(()=>{
  localStorage.removeItem('user')
  localStorage.removeItem('userRole')
  localStorage.removeItem('userData')
  router.push('sign-in')
})
</script>

<template>
  <div class="bg-[#FFF5F0] lg:min-h-[700px] p-4 md:p-20 flex flex-col gap-10 md:gap-20">
    <div class="flex flex-col lg:flex-row items-center gap-6 h-full justify-center">
      <div class="lg:w-1/2 w-full flex flex-col gap-6 lg:pr-24">
        <h1 class="text-3xl lg:text-6xl leading-tight font-extrabold text-[#01696E]">
          TURN SURPLUS FOOD INTO REVENUE
        </h1>
        <h3 class="text-[#01696E] text-2xl lg:text-4xl leading-tight font-medium lg:w-5/6">
          GOT UNSOLD FOOD? DON'T THROW IT AWAY. SELL IT THROUGH FOODIO INSTEAD
        </h3>
        <h4 class="text-[#01A5AD] font-normal text-xl lg:text-2xl leading-tight lg:w-3/4">
          Join 167,786 businesses already making a difference
        </h4>
      </div>
      <div class="lg:w-2/5 w-full flex flex-col mt-6 lg:mt-0">
        <div
          class="h-[10%] w-full flex items-center text-lg lg:text-xl border-b-4 border-b-[#01A5AD] mb-4"
        >
          <h1 class="text-[#01696E] font-bold">SIGN IN</h1>
          <p
            v-if="errors.credential"
            class="text-red-500 text-sm mt-1 font-medium md:py-2 ml-4 pb-4"
          >
            {{ errors.credential }}
          </p>
        </div>
        <div class="h-[80%] w-full flex flex-col gap-6 md:gap-[24px] relative">
          <div class="relative">
            <p class="absolute left-10 text-red-500">*</p>
            <Mail class="absolute top-2 md:top-3 left-4" />
            <input
              type="email"
              v-model="email"
              class="w-full px-12 py-2 text-gray-700 rounded-[21px] shadow-custom h-10 md:h-12"
              placeholder="Email Address"
              @keydown="handleKeyDown"
              required
            />
            <p
              v-if="errors.email && !errors.user"
              class="text-red-500 text-sm mt-1 font-medium md:py-2 ml-4"
            >
              {{ errors.email }}
            </p>
          </div>
          <div class="relative">
            <p class="absolute left-10 text-red-500">*</p>
            <Password class="absolute top-2 md:top-3 left-4" />
            <input
              type="password"
              v-model="password"
              class="w-full px-12 py-2 text-gray-700 rounded-[21px] shadow-custom h-10 md:h-12"
              placeholder="Enter your password"
              @keydown="handleKeyDown"
              required
            />
            <p
              v-if="errors.password && !errors.user"
              class="text-red-500 text-sm mt-1 font-medium md:py-2 ml-4"
            >
              {{ errors.password }}
            </p>
          </div>
        </div>
        <div class="flex gap-2 md:gap-5 flex-col">
          <button
            class="h-8 w-40 rounded-[25px] bg-white mt-6 flex items-center justify-center font-medium border-2 border-[#04292A] hover:text-[#FF7629] hover:border-[#FF7629]"
            @click="signIn"
            :disabled="loading"
          >
            <span>Sign in</span>
          </button>
        </div>
      </div>
    </div>
    <div
      v-if="loading"
      class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-20 z-50"
    >
      <div class="loader"></div>
    </div>
  </div>
</template>

<style scoped>
.loader {
  width: 60px;
  aspect-ratio: 4;
  background: radial-gradient(closest-side at calc(100% / 6) 50%, #000 90%, #0000) 0/75% 100%;
  position: relative;
  animation: l15-0 1s infinite linear;
}
.loader::before {
  content: '';
  position: absolute;
  background: inherit;
  clip-path: inset(0 0 0 50%);
  inset: 0;
  animation: l15-1 0.5s infinite linear;
}
@keyframes l15-0 {
  0%,
  49.99% {
    transform: scale(1);
  }
  50%,
  100% {
    transform: scale(-1);
  }
}
@keyframes l15-1 {
  0% {
    transform: translateX(-37.5%) rotate(0turn);
  }
  80%,
  100% {
    transform: translateX(-37.5%) rotate(1turn);
  }
}
</style>