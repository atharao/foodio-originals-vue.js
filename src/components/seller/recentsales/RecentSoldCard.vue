<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { fetchRecentSales } from '../../../services/seller/recentSales'
import type { RecentSale } from '../../../services/seller/recentSales'
import ProductSkeleton from '../inmyshop/ProductSkeleton.vue'
import Empty from '../../../assets/seller/dashboard/inbox-exclamation-svgrepo-com.svg'
import { globalState } from '../../../views/seller/dashboard/sharedStatusState'

//change via status from orders
watch(
  () => globalState.trackOfOrders,
  (newValue, oldValue) => {
    if (newValue !== oldValue) {
      fetchRecentSalesProducts()
    }
  }
)

const props = defineProps<{
  loopFor: number
}>()

const loading = ref<boolean>(true)
const MAX_PRODUCTS_ON_DASHBOARD = 2

const recentSales = ref<RecentSale[]>([])

//grid class for products different for dashboard and view all
const gridClass = computed(() => {
  return props.loopFor === MAX_PRODUCTS_ON_DASHBOARD ? 'grid-cols-1' : 'md:grid-cols-2 grid-cols-1'
})

//filtering out the products for dashboard
const displayedSales = computed(() => {
  return props.loopFor === MAX_PRODUCTS_ON_DASHBOARD
    ? recentSales.value.slice(0, 2)
    : recentSales.value
})

async function fetchRecentSalesProducts() {
  try {
    recentSales.value = await fetchRecentSales()
  } catch (error) {
    console.error('Error loading recent sales:', error)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  fetchRecentSalesProducts()
})

const sliceName = (text: string | undefined, wordLimit: number) => {
  if (text) {
    if (text.length > wordLimit) {
      return text.substring(0, wordLimit) + '...'
    }
    return text
  }
  return ''
}

const loaderCount = ref(10)
const skeletonCount = computed(() => {
  return props.loopFor === MAX_PRODUCTS_ON_DASHBOARD ? MAX_PRODUCTS_ON_DASHBOARD : loaderCount.value
})
</script>

<template>
  <div v-if="loading" :class="`grid gap-10 relative ${gridClass}`">
    <ProductSkeleton v-for="n in skeletonCount" :key="n" />
  </div>
  <div :class="`grid gap-10 relative ${gridClass}`" v-else-if="recentSales.length > 0">
    <div class="h-24 flex gap-3 shadow-md w-full" v-for="order in displayedSales" :key="order.id">
      <div class="h-full w-1/4">
        <img
          :src="order.order_details[0]?.product.images_url[0]?.image_url"
          alt=""
          class="h-full w-full object-cover"
        />
      </div>
      <div class="h-full w-1/3">
        <p class="text-[#AAAAAA] italic text-[14px] mb-2">
          {{ new Date(order.updated_at).toLocaleDateString() }}
        </p>
        <div class="flex flex-col gap-3">
          <h1 class="text-[#04292A] font-bold text-sm">
            {{ order.order_details[0]?.quantity }}x
            {{ sliceName(order.order_details[0]?.product.name, 20) }}
          </h1>
          <h1 class="text-[#04292A] font-medium md:text-sm w-44 text-[11px]">
            Picked by:
            <span class="font-bold text-orange-500">{{ sliceName(order.customer.name, 12) }} </span>
          </h1>
        </div>
      </div>
      <div class="flex flex-col">
        <h1 class="md:text-sm text-[10px] text-orange-500 flex gap-2">
          <span class="font-bold text-black">Order id: </span>
          <span>#{{ order.order_code }}</span>
        </h1>
        <h1 class="text-[#04292A] font-bold text-sm h-24 flex items-end justify-end mr-2 p-5">
          &#8377;{{ order.total_amount }}
        </h1>
      </div>
    </div>
  </div>
  <div v-else class="w-full text-center">
    <p class="text-lg text-[#FF7629] font-medium">No recent sales</p>
    <Empty class="w-full h-[100px]" />
  </div>
</template>

<style scoped></style>
