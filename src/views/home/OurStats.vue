<script setup lang="ts">
import { ref, onMounted } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const map = ref()
const mapContainer = ref<HTMLDivElement | null>(null)

onMounted(() => {
  if (mapContainer.value) {
    map.value = L.map(mapContainer.value, {
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      doubleClickZoom: false
    }).setView([20, 0], 2)
    L.tileLayer('https://tile.openstreetmap.bzh/br/{z}/{x}/{y}.png', {
      maxZoom: 1,
      minZoom: 1
    }).addTo(map.value)
  }
})
</script>

<template>
  <div
    class="w-full h-[700px] 2xl:h-[1000px] flex items-center justify-center flex-col gap-10 px-10"
  >
    <h1 class="text-[#01696E] 2xl:text-3xl text-2xl md:text-3xl font-bold h-[5%]">Our stats speak of our impact</h1>
    <div ref="mapContainer" class="md:h-[60%] 2xl:h-[60%] h-[50%] 2xl:w-[40%] md:w-[40%] w-full outline-none"></div>
    <div class="h-[10%] border-t-2 2xl:w-[80%] md:w-[80%] flex justify-between items-center">
      <div class="h-full w-4/5 flex 2xl:gap-10 md:gap-10 items-center 2xl:pl-6 md:pl-6">
        <h1
          class="cursor-pointer text-[#04292A] text-xs md:text-sm 2xl:text-sm font-medium hover:border-b-2 border-[#04292A] text-center"
        >
          TERMS & CONDITIONS
        </h1>
        <h1
          class="cursor-pointer text-[#04292A] text-xs md:text-sm 2xl:text-sm font-medium hover:border-b-2 border-[#04292A] text-center"
        >
          PRIVACY POLICY
        </h1>
        <h1
          class="cursor-pointer text-[#04292A] text-xs md:text-sm 2xl:text-sm font-medium hover:border-b-2 border-[#04292A] text-center"
        >
          COOKIE POLICY
        </h1>
      </div>
      <div class="flex gap-3 w-20">
        <img
          src="../../assets/ourstats/instagram 1.png"
          alt="icon"
          class="h-6 w-6 cursor-pointer"
        />
        <img src="../../assets/ourstats/youtube 1.png" alt="icon" class="h-6 w-6 cursor-pointer" />
      </div>
    </div>
  </div>
</template>

<style scoped>
@import 'leaflet/dist/leaflet.css';
</style>
