<script setup lang="ts">
import Card from '../recentsales/RecentSoldCard.vue'
</script>

<template>
  <div class="w-full bg-[#FFF5F0] p-6">
    <div class="p-4 bg-white">
      <h1 class="text-3xl font-bold mb-4 p-4">Recent Sales</h1>
      <div class="gap-10 py-10 h-fit">
        <Card :loop-for="1" />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
