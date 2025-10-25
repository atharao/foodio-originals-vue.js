<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Graph from '../../../components/seller/GraphComponent.vue'
import AddNewItem from '@/components/seller/AddNewItem.vue'
import Card from '../../../components/seller/recentsales/RecentSoldCard.vue'
import InMyShop from '../../../components/seller/inmyshop/InMyShop.vue'
import NewOrdersTable from '../../../components/seller/tables/NewOrders.vue'
import Unclaimed from '../../../components/seller/tables/UnclaimedProducts.vue'
const router = useRouter()

const table = ref<'newOrders' | 'unclaimed' | 'refunds' | 'transactionHistory'>('newOrders')

function switchTable(value: 'newOrders' | 'unclaimed') {
  table.value = value
}

function myShopViewALl() {
  router.push('/seller/my-shop')
}
function moveToAddProducts() {
  router.push('/seller/add-products')
}
</script>

<template>
  <div class="w-full min-h-screen bg-[#FFF5F0] p-4 md:p-8 flex flex-col gap-6">
    <!--Top-->
    <div class="flex flex-col lg:flex-row gap-4">
      <!--Graph-->
      <div class="flex-1 min-h-[300px]">
        <Graph />
      </div>
      <!--Top-Right-->
      <div class="flex flex-col gap-4 lg:w-1/2">
        <!--Add New Item-->
        <div class="flex-1 cursor-pointer">
          <AddNewItem @click="moveToAddProducts" />
        </div>
        <!--Recent Sales-->
        <div class="bg-white py-4 px-4 md:py-[15px] md:px-[37px] gap-3 flex flex-col h-full">
          <div class="flex justify-between items-center h-1/6">
            <h1 class="text-xl md:text-2xl text-[#04292A] font-bold">Recent Sales</h1>
            <button
              class="text-[#FF7629] underline font-medium"
              @click="router.push('recent-sales')"
            >
              View all
            </button>
          </div>
          <div class="gap-6">
            <Card :loopFor="2" />
          </div>
        </div>
      </div>
    </div>
    <!--In my shop-->
    <div class="bg-white py-4 px-4 md:py-[15px] md:px-[37px] gap-3 flex flex-col">
      <div class="flex justify-between items-center h-1/6">
        <h1 class="text-xl md:text-2xl text-[#04292A] font-bold">In My Shop</h1>
        <button class="text-[#FF7629] underline font-medium" @click="myShopViewALl">
          View all
        </button>
      </div>
      <div class="gap-6">
        <InMyShop :loopFor="4" :searchQuery="''" :selectedSortOption="''" />
      </div>
    </div>
    <!--Bottom-->
    <div class="bg-white flex flex-col">
      <div class="flex justify-start gap-20 pt-4 md:pt-10 px-4 md:px-12 h-1/6">
        <button
          class="text-[#B4B4B4] text-sm md:text-lg font-medium hover:border-b-2 hover:border-[#FF7629] hover:text-[#FF7629]"
          :class="{ 'border-b-2 border-[#FF7629] text-[#FF7629]': table === 'newOrders' }"
          @click="switchTable('newOrders')"
        >
          New Orders
        </button>
        <button
          class="text-[#B4B4B4] text-sm md:text-lg font-medium hover:border-b-2 hover:border-[#FF7629] hover:text-[#FF7629]"
          :class="{ 'border-b-2 border-[#FF7629] text-[#FF7629]': table === 'unclaimed' }"
          @click="switchTable('unclaimed')"
        >
          Unclaimed
        </button>
      </div>
      <div class="flex-1 w-full p-2 md:p-4">
        <div
          class="bg-white md:py-[15px] md:px-[37px] gap-3 flex flex-col"
          v-if="table === 'newOrders'"
        >
          <div class="gap-6">
            <NewOrdersTable :loopFor="4" />
          </div>
          <div class="w-full h-1/6 flex justify-end">
            <button class="text-[#FF7629] underline font-medium" @click="router.push('new-orders')">
              View all
            </button>
          </div>
        </div>
        <div
          class="bg-white md:py-[15px] md:px-[37px] gap-3 flex flex-col"
          v-if="table === 'unclaimed'"
        >
          <div class="gap-6">
            <Unclaimed :loopFor="4" />
          </div>
          <div class="w-full h-1/6 flex justify-end">
            <button
              class="text-[#FF7629] underline font-medium"
              @click="router.push('unclaimed-products')"
            >
              View all
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
