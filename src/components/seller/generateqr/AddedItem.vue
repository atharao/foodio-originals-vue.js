<script setup lang="ts">
import { computed, ref } from 'vue'
import Timer from '../../../assets/seller/dashboard/timer.svg'


const productImage = ref<string>('')
const quantityOfSelling = ref<number>(1)
const productName = ref<string>('blueberry pancake stack')
const fullOrder = computed(() => {
  return `${quantityOfSelling.value}x ${productName.value}`
})
const productDescription = ref<string>(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit......'
)
const price = ref<number>(110)
const pickupWindow = ref<string>('08: 22: 47')

let value = 1
</script>

<template>
  <div class="flex gap-4 shadow-md relative" v-if="value > 0">
    <div class="h-full w-1/4">
      <img :src="productImage" alt="" class="h-full w-full" />
    </div>
    <div class="h-full w-3/4 flex">
      <div class="w-4/5 h-full flex flex-col gap-4">
        <div class="w-full h-1/3 pt-3 pl-2 flex gap-4 items-center">
          <h1 class="font-medium text-[#04292A]">{{ fullOrder }}</h1>  
        </div>
        <div class="h-1/3 w-full flex gap-3 items-center pl-2">
          <p class="text-sm text-[#04292A]">Pickup Window</p>
          <Timer />
          <p class="text-[#FF7629] text-sm">{{ pickupWindow }}</p>
        </div>
        <div class="h-1/3 w-full items-center pl-2">
          <p class="text-[#AAAAAA] text-[12px] font-light">
            {{ productDescription }}
          </p>
        </div>
      </div>
      <div class="w-1/5 h-full py-4 flex flex-col justify-between items-center">
        <h1>&#8377; {{ price }}</h1>
      </div>
    </div>
  </div>
  <div v-else class="text-xxl text-[#FF7629] font-medium">No products available in shop</div>
</template>

<style scoped>

</style>
