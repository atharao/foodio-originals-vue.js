<template>
      <PreviouslyBought/>
      <FamousBrands/>
      <NearYou/>
      <NonvegMeals/>
</template>
  
<script setup>
import FamousBrands from '@/components/buyer/home/FamousBrands.vue'
import NearYou from '@/components/buyer/home/NearYou.vue'
import NonvegMeals from '@/components/buyer/home/NonvegMeals.vue'
import PreviouslyBought from '@/components/buyer/home/PreviouslyBought.vue'

defineProps({
  searchQuery: String,
  sortOption: String
});
</script>

  