<script setup lang="ts">
import Logo from '../assets/sidebar/logo.svg'
import HomeIcon from '../assets/sidebar/Homeicon.svg'
import ShopIcon from '../assets/sidebar/shop bag.svg'
import DeliveryIcon from '../assets/sidebar/truck_icon.svg'
import Category from '../assets/sidebar/category.svg'
import StarIcon from '../assets/sidebar/star_icon.svg'
import SettingIcon from '../assets/sidebar/Setting icon.svg'
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
const activeNavItem = ref('home')
const router = useRouter()
const route = useRoute()

const setActiveNavItem = (item: string) => {
  activeNavItem.value = item
  if (item === 'home') {
    router.push('/seller/dashboard')
  } else if (item === 'shop') {
    router.push('/seller/my-shop')
  } else if (item === 'category') {
    router.push('/seller/category')
  }
}

watch(
  () => route.path,
  (newPath) => {
    if (newPath.includes('/seller/dashboard')) {
      activeNavItem.value = 'home'
    } else if (newPath.includes('/seller/my-shop')) {
      activeNavItem.value = 'shop'
    } else if (newPath.includes('/seller/category')) {
      activeNavItem.value = 'category'
    } else if (newPath.includes('/seller/delivery')) {
      activeNavItem.value = 'delivery'
    } else if (newPath.includes('/seller/reviews')) {
      activeNavItem.value = 'reviews'
    } else if (newPath.includes('/seller/setting')) {
      activeNavItem.value = 'setting'
    } else {
      activeNavItem.value = ''
    }
  },
  { immediate: true }
)
</script>
<template>
  <div class="sidebar">
    <div class="container">
      <div>
         <div class="logo">
          <Logo class="cursor-pointer" @click="setActiveNavItem('home')"/>
        </div>
      </div>
      <div class="navbar">
        <div
          class="nav"
          :class="['nav', { active: activeNavItem === 'home' }]"
          @click="setActiveNavItem('home')"
        >
          <HomeIcon />
          <p>Home</p>
        </div>
        <div
          class="nav"
          :class="['nav', { active: activeNavItem === 'shop' }]"
          @click="setActiveNavItem('shop')"
        >
          <ShopIcon />
          <p>My shop</p>
        </div>
        <div
          class="nav"
          :class="['nav', { active: activeNavItem === 'category' }]"
          @click="setActiveNavItem('category')"
        >
          <Category />
          <p>Category</p>
        </div>
        <div
          class="nav"
          :class="['nav', { active: activeNavItem === 'delivery' }]"
          @click="setActiveNavItem('delivery')"
        >
          <DeliveryIcon />
          <p>Delivery</p>
        </div>
        <div
          class="nav"
          :class="['nav', { active: activeNavItem === 'reviews' }]"
          @click="setActiveNavItem('reviews')"
        >
          <StarIcon />
          <p>Reviews & Rating</p>
        </div>
      </div>
    </div>
    <div
      class="setting"
      :class="['navSetting', { active: activeNavItem === 'setting' }]"
      @click="setActiveNavItem('setting')"
    >
      <SettingIcon />
      <p>Settings</p>
    </div>
  </div>
</template>

<style scoped>
.sidebar {
  width: 5rem;
  height: 100vh;
  background-color: hsl(182, 83%, 9%);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: fixed;
  top: 0;
}
.container {
  height: 65%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding-top: 2.5rem;
}

.sidebar p {
  color: #fff;
  font-weight: 510;
  font-size: 0.65rem;
}
.navbar {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.setting {
  position: absolute;
  bottom: 2.5rem;
  margin-left: auto;
  margin-right: auto;
}
.nav,
.setting {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  cursor: pointer;
}
.nav.active p,
.setting.active p {
  border-bottom: 3px solid #01a5ad;
  width: 75%;
}
.navSetting.active p {
  border-bottom: 3px solid #01a5ad;
  width: 100%;
}
</style>
