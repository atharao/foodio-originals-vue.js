<template>
  <SellerHeader />
  <SideBar />
  <div class="containerSeller">
    <router-view />
  </div>
</template>

<script setup>
import { initUserDetails, resetUserToEmpty } from '@/components/profile/store/userStore'
import SellerHeader from '@/components/SellerHeader.vue'
import SideBar from '@/components/SideBar.vue'
import { onBeforeMount, onUnmounted } from 'vue'

onBeforeMount(async () => {
  await initUserDetails()
})
onUnmounted(() => {
  resetUserToEmpty();
})
</script>

<style>
.containerSeller {
  padding: 0px 0px 0px 82px;
  background-color: #fff5f0;
  width: 100%;
}
</style>
