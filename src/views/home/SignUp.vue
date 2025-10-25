<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { getRoles, signup, getFamousBrands } from '../../services/home/signUp'
import type { SignupData, Role, SignupError, FamousBrand } from '../../services/home/signUp'
import { useToast } from 'vue-toastification'
import { useRouter } from 'vue-router'
const router = useRouter()
import Ellipse from '../../assets/signup/Ellipse 32.svg'
import One from '../../assets/signup/1.svg'
import Two from '../../assets/signup/2.svg'
import Three from '../../assets/signup/3.svg'
import Four from '../../assets/signup/4.svg'
import QuestionMark from '../../assets/signup/Questionmark icon.svg'
import Mail from '../../assets/signup/Mail.svg'
import CallButton from '../../assets/signup/Call Button.svg'
import Briefcase from '../../assets/signup/Brief Case Icon.svg'
import Password from '../../assets/signup/password.svg'

const toast = useToast()
const role = ref<string>('')
const name = ref<string>('')
const phone_number = ref<string>('')
const email = ref<string>('')
const password = ref<string>('')
const confirmPassword = ref<string>('')
const policy = ref<boolean>(false)
const newsletter = ref<boolean>(false)
const dropdown = ref<boolean>(false)
const dropdownRef = ref<HTMLElement | null>(null)
let urlParams = new URLSearchParams(window.location.search)
let paramRole = urlParams.get('role')
const roles = ref<Role[]>([])
if (paramRole === 'buyer') {
  role.value = 'buyer'
} else if (paramRole === 'seller') {
  role.value = 'seller'
} else {
  role.value = ''
}
const loading = ref<boolean>(false)
const fieldErrors = ref<any>({})

const famousBrands = ref<FamousBrand[]>([])

onMounted(async () => {
  try {
    roles.value = await getRoles()
    famousBrands.value = await getFamousBrands()
  } catch (error) {
    console.error('Failed to fetch data:', error)
  }
  document.addEventListener('click', handleClickOutside)
  window.scrollTo(0, 0)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

function handleClickOutside(event: Event) {
  const target = event.target as HTMLElement
  if (!target.closest('.dropdown') && dropdown.value) {
    dropdown.value = false
  }
}

function selectRole(selectedRole: string) {
  role.value = selectedRole
  dropdown.value = false
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

async function handleSignup(event: Event) {
  event.preventDefault()
  fieldErrors.value = {}
  loading.value = true

  const signupData: SignupData = {
    role: role.value,
    name: name.value,
    phone_number: phone_number.value,
    email: email.value,
    password: password.value,
    confirmPassword: confirmPassword.value,
    termsAccepted: policy.value
  }

  try {
    await signup(signupData)
    toast.success('Registration successful')
    router.push('/confirm-user')
  } catch (err) {
    const signupError = err as SignupError
    toast.error('Signup failed. Please check the form for errors.')
    if (signupError.role) {
      fieldErrors.value.role = signupError.role.join('; ')
    }
    if (signupError.name) {
      fieldErrors.value.name = signupError.name.join('; ')
    }
    if (signupError.phone_number) {
      fieldErrors.value.phone_number = signupError.phone_number.join('; ')
    }
    if (signupError.email) {
      fieldErrors.value.email = signupError.email.join('; ')
    }
    if (signupError.password) {
      fieldErrors.value.password = signupError.password.join('; ')
    }
    if (signupError.confirmPassword) {
      fieldErrors.value.confirmPassword = signupError.confirmPassword.join('; ')
    }
    if (signupError.termsAccepted) {
      fieldErrors.value.termsAccepted = signupError.termsAccepted.join('; ')
    }
    scrollToTop()
  } finally {
    loading.value = false
  }
}

function toggleDropdown(event: Event) {
  event.stopPropagation()
  dropdown.value = !dropdown.value
}

function signInPage() {
  router.push('/sign-in')
}
</script>

<template>
  <div
    class="bg-[#FFF5F0] min-h-screen p-4 md:p-20 flex flex-col gap-10 md:gap-20 relative scroll-smooth"
  >
    <!--Top-->
    <div class="flex flex-col lg:flex-row gap-12">
      <div class="lg:w-1/2 w-full flex flex-col gap-12 lg:pr-24 ml-4">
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
          class="h-[10%] w-full flex items-center text-lg lg:text-xl border-b-4 border-b-[#01A5AD]"
        >
          <pre class="text-[#01696E] font-bold font-sans">REGISTER NOW</pre>
        </div>
        <div class="h-[80%] w-full flex flex-col gap-6 md:gap-[24px] relative">
          <div class="relative">
            <p class="absolute top-4 left-9 text-red-500">*</p>
            <QuestionMark class="absolute top-6 md:top-7 left-3" />
            <input
              type="text"
              v-model="role"
              readonly
              class="w-full px-12 py-2 mt-4 text-gray-700 rounded-[21px] shadow-custom h-10 md:h-12 capitalize"
              placeholder="I am ..."
              required
              @click="toggleDropdown"
            />
            <p v-if="fieldErrors.role" class="text-red-500 text-sm mt-1 font-medium md:py-2 ml-4">
              {{ fieldErrors.role }}
            </p>
          </div>
          <transition name="dropdown">
            <div
              ref="dropdownRef"
              class="dropdown absolute left-0 w-full mt-14 md:mt-16 bg-white border border-gray-200 rounded-md shadow-lg z-10"
              v-if="dropdown"
            >
              <ul class="py-2">
                <li
                  v-for="(role, index) in roles"
                  :key="index"
                  class="px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer capitalize"
                  @click="selectRole(role.role)"
                >
                  {{ role.role }}
                </li>
              </ul>
            </div>
          </transition>

          <div class="relative">
            <p class="absolute left-9 text-red-500">*</p>
            <Briefcase class="absolute top-2 md:top-3 left-4" />
            <input
              type="text"
              v-model="name"
              class="w-full px-12 py-2 text-gray-700 rounded-[21px] shadow-custom h-10 md:h-12"
              placeholder="Full Name"
              required
            />
            <p v-if="fieldErrors.name" class="text-red-500 text-sm mt-1 font-medium md:py-2 ml-4">
              {{ fieldErrors.name }}
            </p>
          </div>
          <div class="relative">
            <p class="absolute left-9 text-red-500">*</p>
            <CallButton class="absolute top-2 md:top-3 left-4" />
            <input
              type="string"
              v-model="phone_number"
              class="w-full px-12 py-2 text-gray-700 rounded-[21px] shadow-custom h-10 md:h-12"
              placeholder="Phone Number"
              required
            />
            <p
              v-if="fieldErrors.phone_number"
              class="text-red-500 text-sm mt-1 font-medium md:py-2 ml-4"
            >
              {{ fieldErrors.phone_number }}
            </p>
          </div>
          <div class="relative">
            <p class="absolute left-10 text-red-500">*</p>
            <Mail class="absolute top-2 md:top-3 left-4" />
            <input
              type="email"
              v-model="email"
              class="w-full px-12 py-2 text-gray-700 rounded-[21px] shadow-custom h-10 md:h-12"
              placeholder="Email Address"
              required
            />
            <p v-if="fieldErrors.email" class="text-red-500 text-sm mt-1 font-medium md:py-2 ml-4">
              {{ fieldErrors.email }}
            </p>
          </div>
          <div class="relative">
            <p class="absolute left-9 text-red-500">*</p>
            <Password class="absolute top-2 md:top-3 left-4" />
            <input
              type="password"
              v-model="password"
              class="w-full px-12 py-2 text-gray-700 rounded-[21px] shadow-custom h-10 md:h-12"
              placeholder="Choose a password"
              required
            />
            <p
              v-if="fieldErrors.password"
              class="text-red-500 text-sm mt-1 font-medium md:py-2 ml-4"
            >
              {{ fieldErrors.password }}
            </p>
          </div>
          <div class="relative">
            <p class="absolute left-9 text-red-500">*</p>
            <Password class="absolute top-2 md:top-3 left-4" />
            <input
              type="password"
              v-model="confirmPassword"
              class="w-full px-12 py-2 text-gray-700 rounded-[21px] shadow-custom h-10 md:h-12"
              placeholder="Confirm your password"
              required
            />
            <p
              v-if="fieldErrors.confirmPassword"
              class="text-red-500 text-sm mt-1 font-medium md:py-2 ml-4"
            >
              {{ fieldErrors.confirmPassword }}
            </p>
          </div>
          <div class="flex items-start gap-2 md:gap-[16px] flex-col">
            <div class="flex items-center gap-3">
              <input
                type="checkbox"
                class="form-checkbox h-3 w-3 text-[#04292A]"
                v-model="policy"
                required
              />
              <label class="inline-flex items-center gap-2 md:gap-3 font-medium text-sm">
                <p class="absolute left-4 text-red-500">*</p>
                <span class="ml-2 text-gray-700 italic"
                  >I accept Foodio's
                  <span class="underline cursor-pointer">Privacy Policy</span> and
                  <span class="underline cursor-pointer">Terms and Conditions</span>.</span
                >
              </label>
            </div>
            <p v-if="fieldErrors.termsAccepted" class="text-red-500 text-sm mt-1 font-medium ml-4">
              {{ fieldErrors.termsAccepted }}
            </p>
            <label class="inline-flex items-center gap-2 md:gap-3 font-medium text-sm">
              <input
                type="checkbox"
                class="form-checkbox h-3 w-3 text-[#04292A]"
                v-model="newsletter"
              />
              <span class="ml-2 text-gray-700 italic"
                >I accept to receive newsletters, information and tips from Foodio by email, I can
                unsubscribe at any time.</span
              >
            </label>
          </div>
        </div>
        <div class="flex gap-2 md:gap-5 flex-col">
          <button
            class="h-8 w-20 rounded-[25px] bg-white mt-6 flex items-center justify-center font-medium border-2 border-[#04292A] hover:text-[#FF7629] hover:border-[#FF7629]"
            @click="handleSignup"
          >
            Sign up
          </button>
          <h1 class="text-lg md:text-xl font-medium">OR</h1>
          <div class="flex items-center gap-2 md:gap-4">
            <p class="font-medium text-[#01696E]">Already have an account?</p>
            <button
              class="h-8 w-20 rounded-[25px] bg-white flex items-center justify-center font-medium border-2 border-[#04292A] hover:text-[#FF7629] hover:border-[#FF7629]"
              @click="signInPage"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
    <!--TRUSTED BY LEADING FOOD BUSINESSES-->
    <div class="h-auto lg:h-[266px] w-full flex flex-col gap-10 md:gap-2">
      <div class="h-1/3 w-full flex justify-center">
        <div class="border-b-4 h-10 border-[#01A5AD]">
          <h1 class="text-lg 2xl:text-3xl md:text-3xl text-[#01696E] font-bold">
            TRUSTED BY LEADING FOOD BUSINESSES
          </h1>
        </div>
      </div>
      <div class="h-2/3 w-full flex flex-col md:flex-row gap-4 md:gap-20">
        <div
          v-for="brand in famousBrands.slice(0, 4)"
          :key="brand.id"
          class="flex-1 flex flex-col items-center justify-center"
        >
          <div class="h-32 w-32 md:h-40 md:w-40 flex items-center justify-center">
            <img
              :src="brand.user_details?.business_image_url || '/path/to/default/image.png'"
              :alt="brand.user_details?.business_name || 'Brand logo'"
              class="image h-full w-full object-cover rounded-full"
            />
          </div>
          <p class="text-center mt-2 text-sm text-gray-600">
            {{ brand.user_details?.business_name }}
          </p>
        </div>
      </div>
    </div>
    <!--How it works-->
    <div class="h-auto lg:h-[421px] w-full flex flex-col">
      <div class="h-1/3 w-full flex justify-center">
        <div class="border-b-4 h-10 border-[#01A5AD]">
          <h1 class="text-2xl md:text-3xl text-[#01696E] font-bold">HOW IT WORKS</h1>
        </div>
      </div>
      <div class="h-2/3 w-full flex flex-col md:flex-row gap-6 md:gap-20">
        <div class="h-auto md:h-52 w-full md:w-1/4 flex flex-col gap-10">
          <div class="h-1/2 w-full relative flex items-center justify-center">
            <Ellipse />
            <One class="absolute left-52 top-7 md:left-36 2xl:left-52" />
          </div>
          <div class="flex justify-center items-center md:justify-end w-full h-1/2">
            <p class="text-[#04292A] md:w-1/2 font-medium text-center md:text-right">
              List your surplus food on the app as a Magic Bag or meal
            </p>
          </div>
        </div>
        <div class="h-auto md:h-52 w-full md:w-1/4 flex flex-col gap-10">
          <div class="h-1/2 w-full relative flex items-center justify-center">
            <Ellipse />
            <Two class="absolute left-52 top-7 md:left-36 2xl:left-52" />
          </div>
          <div class="flex items-center justify-center md:justify-end w-full h-1/2">
            <p class="text-[#04292A] md:w-1/2 font-medium text-center md:text-right">
              Customers can save your surplus food and pre-pay through the app
            </p>
          </div>
        </div>
        <div class="h-auto md:h-52 w-full md:w-1/4 flex flex-col gap-10">
          <div class="h-1/2 w-full relative flex items-center justify-center">
            <Ellipse />
            <Three class="absolute left-52 top-7 md:left-36 2xl:left-52" />
          </div>
          <div class="flex items-center justify-center md:justify-end w-full h-1/2">
            <p class="text-[#04292A] md:w-1/2 font-medium text-center md:text-right">
              Customers pick-up their order from your store at a time you choose
            </p>
          </div>
        </div>
        <div class="h-auto md:h-52 w-full md:w-1/4 flex flex-col gap-12">
          <div class="h-1/2 w-full relative flex items-center justify-center">
            <Ellipse />
            <Four class="absolute left-52 top-7 md:left-36 2xl:left-52" />
          </div>
          <div class="flex items-center justify-center md:justify-end w-full h-1/2">
            <p class="text-[#04292A] md:w-1/2 font-medium text-center md:text-right">
              You generate additional revenue, help the planet, and increase your business'
              visibility
            </p>
          </div>
        </div>
      </div>
    </div>
    <!--A SOLUTION FOR EVERY FOOD BUSINESS-->
    <div class="h-auto lg:h-[576px] w-full flex flex-col">
      <div class="h-1/5 w-full flex justify-center">
        <div class="border-b-4 h-10 border-[#01A5AD]">
          <h1 class="text-2xl md:text-3xl text-[#01696E] font-bold">
            A SOLUTION FOR EVERY FOOD BUSINESS
          </h1>
        </div>
      </div>
      <div class="h-4/5 w-full flex flex-col lg:flex-row gap-6 md:gap-20 justify-center relative">
        <img
          class="w-full lg:w-auto h-56 md:h-full 2xl:h-full"
          src="../../assets/signup/SolutionRectangle.png"
          alt=""
        />
        <div
          class="bg-[#FFFFFF] md:h-auto w-40 md:w-80 absolute left-4 md:left-32 pt-4 md:pt-12 pr-4 md:pr-14 pb-4 md:pb-8 pl-4 md:pl-14 gap-2 flex flex-col rounded-[5px] 2xl:left-96 md:top-14 2xl:top-14"
        >
          <div class="flex-1 gap-4 flex flex-col">
            <h1 class="text-[#01696E] font-bold text-xs md:text-3xl">LESS WASTE, MORE PROFIT</h1>
            <p class="text-[#01696E] font-light text-xs md:text-xl">
              Foodio is the first solution we've found to help businesses like ours curb food waste.
            </p>
          </div>
          <div class="flex justify-start items-end">
            <button
              class="h-8 w-20 rounded-[25px] bg-white flex items-center justify-center font-medium border-2 border-[#04292A] hover:text-[#FF7629] hover:border-[#FF7629]"
              @click="scrollToTop"
            >
              Join us
            </button>
          </div>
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
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.3s ease-out;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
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

.image {
  filter: drop-shadow(3px 4px 1px black);
}
</style>
