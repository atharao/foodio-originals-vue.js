<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { getNewOrders, patchOrderStatus } from '../../../services/seller/newOrder'
import DownArrow from '../../../assets/seller/dashboard/myshop/Drop down icon.svg'
import type { NewOrder, Item } from '../../../services/seller/newOrder'
import TableSkeleton from './TableSkeleton.vue'
import Empty from '../../../assets/seller/dashboard/inbox-exclamation-svgrepo-com.svg'
import { useToast } from 'vue-toastification'
import { incrementTrackOfOrders } from '../../../views/seller/dashboard/sharedStatusState'

const toast = useToast()

const props = defineProps({
  loopFor: Number
})
const MAX_PRODUCTS_ON_DASHBOARD = 4
const newOrders = ref<NewOrder | null>(null)
const loading = ref(true)
const statusDropdowns = ref<{ [key: string]: boolean }>({})
const currentPage = ref(1)
const totalPages = ref<number>(1)
const itemsPerPage = ref(15)

function toggleStatusDropdown(orderId: number) {
  statusDropdowns.value[orderId] = !statusDropdowns.value[orderId]
  if (statusDropdowns.value[orderId]) {
    setTimeout(() => {
      shouldShowAbove(orderId)
    }, 0)
  }
}

const orderStatusOptions = [
  { label: 'pending', value: 'pending' },
  { label: 'completed', value: 'completed' },
  { label: 'unclaimed', value: 'unclaimed' },
  { label: 'rejected', value: 'rejected' },
  { label: 'expired', value: 'expired' }
]

async function fetchOrders(page: number = 1) {
  try {
    loading.value = true
    const response = await getNewOrders(page, itemsPerPage.value, '')
    newOrders.value = response
    totalPages.value = response.totalPages
    currentPage.value = response.page
  } catch (error) {
    console.error('Error fetching orders:', error)
  } finally {
    loading.value = false
  }
}

//for sharing state with myShop
const handleOrderStatusChange = () => {
  incrementTrackOfOrders()
}

async function changeStatus(order: Item, status: string, orderId: number) {
  try {
    statusDropdowns.value[orderId] = false
    if (status !== 'pending') {
      const updatedOrder = await patchOrderStatus(order.id, status)
      order.status = updatedOrder.status
      handleOrderStatusChange()
      toast.success(`Status changed to ${status}`)
    }
  } catch (error) {
    console.error('Error updating status:', error)
    toast.error('Failed to update status')
  }
}

const statusClass: any = (status: string) => {
  return {
    'bg-red-600 text-white cursor-default capitalize': status === 'expired',
    'bg-blue-400 text-white cursor-pointer capitalize': status === 'pending',
    'bg-green-600 text-white cursor-default capitalize': status === 'completed',
    'bg-slate-500 text-white cursor-default capitalize': status === 'unclaimed',
    'bg-gray-400 text-white cursor-default capitalize': status === 'rejected'
  }
}

const displayedOrders = computed(() => {
  if (!newOrders.value || !newOrders.value?.items) return []
  const orders = newOrders.value.items
  const slicedOrders =
    props.loopFor === MAX_PRODUCTS_ON_DASHBOARD
      ? orders.slice(0, MAX_PRODUCTS_ON_DASHBOARD)
      : orders
  return slicedOrders
})

onMounted(() => {
  fetchOrders()
  window.addEventListener('click', closeAllDropdowns)
})

onUnmounted(() => {
  window.removeEventListener('click', closeAllDropdowns)
})

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const sliceName = (text: string | undefined, wordLimit: number) => {
  if (text) {
    if (text.length > wordLimit) {
      return text.substring(0, wordLimit) + '...'
    }
    return text
  }
  return ''
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    fetchOrders(currentPage.value + 1)
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    fetchOrders(currentPage.value - 1)
  }
}

const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    fetchOrders(page)
  }
}

const displayPageNumbers = computed(() => {
  const range = []

  range.push(1)

  if (currentPage.value > 3) {
    range.push('...')
  }
  if (currentPage.value > 2) {
    range.push(currentPage.value - 1)
  }
  if (currentPage.value !== 1) {
    range.push(currentPage.value)
  }
  if (currentPage.value < totalPages.value - 1) {
    range.push(currentPage.value + 1)
  }
  if (currentPage.value < totalPages.value - 2) {
    range.push('...')
  }
  if (totalPages.value !== 1 && !range.includes(totalPages.value)) {
    range.push(totalPages.value)
  }

  return range
})

const closeAllDropdowns = (event: MouseEvent) => {
  if (!(event.target as HTMLElement).closest('.status-dropdown')) {
    Object.keys(statusDropdowns.value).forEach((key) => {
      statusDropdowns.value[key] = false
    })
  }
}

const shouldShowAbove = (orderId: number) => {
  const element = document.querySelector(`.status-dropdown[data-order-id="${orderId}"]`)
  if (element) {
    const rect = element.getBoundingClientRect()
    const spaceBelow = window.innerHeight - rect.bottom
    return spaceBelow < 200
  }
  return false
}
</script>

<template>
  <div
    class="w-full h-full bg-[#FFF5F0]"
    :class="{ 'p-5': props.loopFor !== MAX_PRODUCTS_ON_DASHBOARD }"
  >
    <div class="w-full h-full bg-white p-3">
      <div>
        <h1 class="text-3xl font-bold pl-5 pt-3" v-if="props.loopFor !== MAX_PRODUCTS_ON_DASHBOARD">
          Orders
        </h1>
      </div>

      <TableSkeleton v-if="loading" />

      <div v-else class="w-full flex items-center justify-center">
        <table class="w-full border-separate border-spacing-y-1 hidden md:table">
          <div v-if="displayedOrders.length === 0" class="w-full">
            <div class="text-center text-lg text-[#FF7629] font-medium w-full">
              Currently no new orders
              <Empty class="w-full h-[100px]" />
            </div>
          </div>
          <thead class="w-full" v-else>
            <tr class="w-full border-[#04292A]">
              <th class="text-[#04292A] font-bold w-1/6">Order code</th>
              <th class="text-[#04292A] font-bold w-1/6">Product name</th>
              <th class="text-[#04292A] font-bold py-4">Quantity</th>
              <th class="text-[#04292A] font-bold py-4 w-1/6">Ordered by</th>
              <th class="text-[#04292A] font-bold py-4 w-1/6">Ordered on</th>
              <th class="text-[#04292A] font-bold py-4 w-1/6">Price</th>
              <th class="text-[#04292A] font-bold py-4 w-1/6">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in displayedOrders || []" :key="order.id" class="hover:bg-gray-200">
              <td class="text-center p-1 border-[1px] text-orange-500">#{{ order.order_code }}</td>
              <td class="text-center p-1 border-[1px]">
                {{ sliceName(order.order_details[0].product.name, 20) }}
              </td>
              <td class="text-center p-1 border-[1px]">{{ order.order_details[0].quantity }}</td>
              <td class="text-center p-1 border-[1px] break-all">
                {{ sliceName(order.customer.name, 20) }}
              </td>
              <td class="text-center p-1 border-[1px] text-sm">
                {{ formatDate(order.created_at) }}
              </td>
              <td class="text-center p-1 border-[1px]">&#8377;{{ order.total_amount }}</td>
              <td class="text-center flex">
                <div class="flex space-x-4 w-full">
                  <div
                    class="relative w-full status-dropdown"
                    @click.stop
                    :data-order-id="order.id"
                  >
                    <DownArrow
                      class="absolute bottom-3 right-2 cursor-pointer fill-black"
                      @click="toggleStatusDropdown(order.id)"
                      v-if="order.status === 'pending'"
                    />
                    <input
                      @click="toggleStatusDropdown(order.id)"
                      class="border p-2 rounded w-full h-full cursor-default text-center"
                      :class="statusClass(order.status)"
                      v-model="order.status"
                      :disabled="
                        order.status === 'completed' ||
                        order.status === 'unclaimed' ||
                        order.status === 'rejected' ||
                        order.status === 'expired'
                      "
                      readonly
                    />
                    <div
                      v-if="statusDropdowns[order.id]"
                      class="absolute w-full max-w-[200px] bg-white border rounded-md shadow-lg z-10 overflow-hidden"
                      :class="{
                        'bottom-full mb-1': shouldShowAbove(order.id),
                        'top-full mt-1': !shouldShowAbove(order.id)
                      }"
                      style="right: 0"
                    >
                      <div class="max-h-48 overflow-y-auto">
                        <div
                          v-for="option in orderStatusOptions"
                          :key="option.label"
                          @click="changeStatus(order, option.value, order.id)"
                          class="px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors duration-200 text-sm capitalize"
                        >
                          {{ option.label }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="md:hidden">
          <div
            v-if="displayedOrders.length === 0"
            class="text-xxl text-[#FF7629] font-medium p-10 text-center"
          >
            Currently no new orders
            <Empty class="w-full h-[100px]" />
          </div>
          <div
            v-for="order in displayedOrders || []"
            :key="order.id"
            class="bg-white shadow-md rounded-lg m-4 p-4"
          >
            <div class="flex justify-between items-center mb-2">
              <h2 class="font-bold text-lg">{{ order.order_details[0].product.name }}</h2>
              <span class="text-sm">Qty: {{ order.order_details[0].quantity }}</span>
            </div>
            <div class="text-sm mb-2">
              <td class="text-center break-all">
                <span class="font-bold text-orange-500">Ordered by: </span>
                {{ sliceName(order.customer.name, 20) }}
              </td>
              <p class="text-sm">
                <span class="font-bold text-orange-500">Order code:</span> #{{ order.order_code }}
              </p>
              <p>
                <span class="font-bold text-orange-500">Ordered on: </span
                >{{ formatDate(order.created_at) }}
              </p>
              <p>
                <span class="font-bold text-orange-500">Price: </span> &#8377;{{
                  order.total_amount
                }}
              </p>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm"><span class="font-bold text-orange-500"> Status: </span></span>
              <div class="relative" @click.stop :data-order-id="order.id">
                <DownArrow
                  class="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer fill-white"
                  @click="toggleStatusDropdown(order.id)"
                  v-if="order.status === 'pending'"
                />
                <input
                  @click="toggleStatusDropdown(order.id)"
                  class="border p-2 rounded w-32 cursor-pointer text-sm"
                  :class="statusClass(order.status)"
                  v-model="order.status"
                  :disabled="
                    order.status === 'unclaimed' ||
                    order.status === 'completed' ||
                    order.status === 'rejected' ||
                    order.status === 'expired'
                  "
                  readonly
                />
                <div
                  v-if="statusDropdowns[order.id]"
                  class="absolute w-full max-w-[200px] bg-white border rounded-md shadow-lg z-10 overflow-hidden"
                  :class="{
                    'bottom-full mb-1': shouldShowAbove(order.id),
                    'top-full mt-1': !shouldShowAbove(order.id)
                  }"
                  style="right: 0"
                >
                  <div
                    v-for="option in orderStatusOptions"
                    :key="option.label"
                    @click="changeStatus(order, option.value, order.id)"
                    class="px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors duration-200 text-sm capitalize"
                  >
                    {{ option.label }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="flex flex-col items-center space-y-2 bg-white p-4"
      v-if="props.loopFor !== 4 && totalPages > 1"
    >
      <div class="flex flex-wrap justify-center items-center gap-2">
        <button
          @click="prevPage"
          :disabled="currentPage === 1"
          class="px-2 py-1 bg-orange-500 text-white rounded disabled:bg-gray-300 hover:bg-orange-600 transition-colors text-xs sm:text-sm"
        >
          &laquo; Prev
        </button>
        <div class="flex flex-wrap justify-center gap-1">
          <button
            v-for="page in displayPageNumbers"
            :key="page"
            @click="typeof page === 'number' ? goToPage(page) : null"
            :class="{
              'bg-orange-500 text-white': page === currentPage,
              'bg-gray-200 hover:bg-gray-300': page !== currentPage,
              'cursor-default': typeof page !== 'number'
            }"
            class="px-2 py-1 rounded transition-colors text-xs sm:text-sm"
          >
            {{ page }}
          </button>
        </div>
        <button
          @click="nextPage"
          :disabled="currentPage === totalPages"
          class="px-2 py-1 bg-orange-500 text-white rounded disabled:bg-gray-300 hover:bg-orange-600 transition-colors text-xs sm:text-sm"
        >
          Next &raquo;
        </button>
      </div>
      <div class="text-xs sm:text-sm text-gray-600">Page {{ currentPage }} of {{ totalPages }}</div>
    </div>
  </div>
</template>

<style scoped></style>
