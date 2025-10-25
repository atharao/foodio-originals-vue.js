<template>
 <div>
    <HomeHeader />
    <router-view/>
    <FooterContent />
 </div>
</template>
  
  <script setup >
  import HomeHeader from '@/components/HomeHeader.vue'
  import FooterContent from '@/components/FooterContent.vue'

  </script>
  
  