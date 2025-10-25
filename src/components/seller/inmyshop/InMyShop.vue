<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import EditIcon from '../../../assets/seller/dashboard/edit.svg'
import DeleteIcon from '../../../assets/seller/dashboard/delete icon.svg'
import Timer from '../../../assets/seller/dashboard/timer.svg'
import { getSellerProducts } from '../../../services/seller/myShop'
import type { Product } from '../../../services/seller/myShop'
import { deleteProductById } from '../../../services/seller/deleteProduct'
import Empty from '../../../assets/seller/dashboard/face-frown-svgrepo-com.svg'
import DeleteModal from '../../../components/seller/deleteproduct/DeleteModal.vue'
import ProductSkeleton from './ProductSkeleton.vue'
import { globalState } from '../../../views/seller/dashboard/sharedStatusState'

const MAX_PRODUCTS_ON_DASHBOARD = 4
const deleteModal = ref(false)
const productIdToDelete = ref<number>()
const router = useRouter()
const toast = useToast()

const myShop = ref<Partial<Product>[] | null>(null)
const countdownTimers = ref<{ [key: number]: string }>({})
const loading = ref<boolean>(true)
const currentPage = ref<number>(1)
const totalPages = ref<number>(1)

const props = defineProps<{
  loopFor: number
  searchQuery: string
  selectedSortOption: string
}>()

//change via status from orders
watch(
  () => globalState.trackOfOrders,
  (newValue, oldValue) => {
    if (newValue !== oldValue) {
      fetchProducts(currentPage.value)
    }
  }
)

watch(deleteModal, (newVal) => {
  if (newVal) {
    document.body.classList.add('overflow-hidden')
  } else {
    document.body.classList.remove('overflow-hidden')
  }
})

const fetchProducts = async (page = 1, limit = 16) => {
  try {
    const sortParams = getSortParams(props.selectedSortOption)
    const data = await getSellerProducts(
      page,
      limit,
      sortParams.sortBy,
      sortParams.sortOrder,
      props.searchQuery || undefined
    )
    myShop.value = data.items || []
    totalPages.value = data.totalPages
    startCountdownTimers()
    productImageHandler()
  } catch (error) {
    console.error('Failed to fetch seller products:', error)
  } finally {
    loading.value = false
  }
}

//filtering out products for dashboard
const displayedProducts = computed(() => {
  if (!myShop.value) return []

  let filteredProducts = myShop.value

  if (props.loopFor === MAX_PRODUCTS_ON_DASHBOARD) {
    filteredProducts = filteredProducts.filter((product) => product.status !== 'expired')
    return filteredProducts.slice(0, MAX_PRODUCTS_ON_DASHBOARD)
  }

  return filteredProducts
})

//sort filters
const getSortParams = (sortOption: string): { sortBy?: string; sortOrder?: string } => {
  switch (sortOption) {
    case 'Sort by in stock products':
      return { sortBy: 'status', sortOrder: 'ASC' }
    case 'Sort by expired products':
      return { sortBy: 'status', sortOrder: 'DESC' }
    case 'Sort by price low to high':
      return { sortBy: 'reduced_price', sortOrder: 'ASC' }
    case 'Sort by price high to low':
      return { sortBy: 'reduced_price', sortOrder: 'DESC' }
    default:
      return { sortBy: 'status', sortOrder: 'ASC' }
  }
}

//searching
watch(
  [() => props.searchQuery, () => props.selectedSortOption],
  () => {
    fetchProducts(currentPage.value)
  },
  { immediate: true }
)

function productImageHandler() {
  if (myShop.value) {
    for (const product of myShop.value) {
      if (product.images_url && product.images_url.length > 0) {
        product['image_url'] = product.images_url[0].image_url
      }
    }
  }
}

const openDeleteModal = (productId: number) => {
  productIdToDelete.value = productId
  deleteModal.value = true
}

//delete product
const handleConfirmDelete = async (productId: number) => {
  try {
    const result = await deleteProductById(productId)
    if (result === 'Product deleted successfully') {
      toast.success('Item deleted')
      myShop.value = myShop.value?.filter((product) => product.id !== productId) || []
    } else {
      toast.error(result)
    }
  } catch (error) {
    console.error('Failed to delete product:', error)
    toast.error('An unexpected error occurred')
  } finally {
    closeDeleteModal()
  }
}

const closeDeleteModal = () => {
  deleteModal.value = false
}

onMounted(() => {
  fetchProducts(currentPage.value)
})

//timer
function startCountdownTimers() {
  setInterval(() => {
    if (myShop.value) {
      myShop.value.forEach((product) => {
        if (product.expiry_time) {
          const remainingTime = getTimeRemaining(product.expiry_time)
          countdownTimers.value[product.id!] = remainingTime.timeString
          if (remainingTime.expired && product.status !== 'expired') {
            product.status = 'expired'
          }
        }
      })
    }
  }, 1000)
}

function getTimeRemaining(expiryTime: string) {
  const total = Date.parse(expiryTime) - Date.now()
  if (total <= 0) {
    return { expired: true, timeString: 'Expired' }
  }
  const seconds = Math.floor((total / 1000) % 60)
  const minutes = Math.floor((total / 1000 / 60) % 60)
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  return { expired: false, timeString: `${hours}h ${minutes}m ${seconds}s` }
}

//pagination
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
const changePage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    fetchProducts(currentPage.value)
  }
}
const navigateToEditMeal = (productId: number) => {
  router.push(`/seller/edit-meal/${productId}`)
}

const sliceDescription = (text: string | undefined, wordLimit: number) => {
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
  <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-2 gap-10 relative">
    <ProductSkeleton v-for="n in skeletonCount" :key="n" />
  </div>
  <div
    v-else-if="displayedProducts && displayedProducts.length > 0"
    class="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-2 gap-10 relative"
  >
    <div
      class="flex gap-4 shadow-md relative bg-white h-32"
      v-for="(product, index) in displayedProducts"
      :key="index"
      :class="
        product.status === 'expired' || countdownTimers[product.id!] === 'Expired'
          ? 'bg-gray-300'
          : ''
      "
    >
      <div
        v-if="product.status === 'expired' || countdownTimers[product.id!] === 'Expired'"
        class="text-4xl font-lg h-full w-full absolute top-0 left-0 opacity-85 bg-gray-300 flex items-center justify-center text-black gap-5"
      >
        <p>Expired</p>
        <DeleteIcon class="cursor-pointer h-8 w-8" @click="openDeleteModal(product.id!)" />
      </div>
      <div
        v-if="
          product.quantity === 0 && product.total_sales !== null && product.status !== 'expired'
        "
        class="text-4xl font-lg h-full w-full absolute top-0 left-0 opacity-85 bg-gray-300 flex items-center justify-center text-black gap-5"
      >
        <p>Sold Out</p>
        <DeleteIcon class="cursor-pointer h-8 w-8" @click="openDeleteModal(product.id!)" />
      </div>
      <!-- Product Image -->
      <div class="h-full w-1/3 md:w-1/3">
        <img :src="product.image_url" alt="Product Image" class="h-full w-full object-cover" />
      </div>
      <!-- Product Details -->
      <section class="h-full w-2/3 md:w-3/4 flex">
        <div class="w-full h-full flex flex-col gap-2 md:gap-4 2xl:gap-4">
          <div class="w-full h-1/3 pt-3 pl-2 flex gap-4 items-center">
            <h1 class="font-medium text-xs md:text-lg text-[#04292A]">
              <span
                v-if="product.quantity && product.quantity > 0"
                class="font-bold text-xs md:text-lg"
                >{{ `${product.quantity}x` }}</span
              >
              <span class="font-bold text-xs md:text-lg" v-else-if="product.quantity === 0"
                >0x</span
              >
              {{ sliceDescription(product.name, 20) }}
            </h1>
            <div class="flex items-center md:gap-2 mr-2 gap-1">
              <button>
                <EditIcon class="md:w-full md:h-7 h-5" @click="navigateToEditMeal(product.id!)" />
              </button>
              <button>
                <DeleteIcon
                  @click="openDeleteModal(product.id!)"
                  class="md:w-full md:h-5 h-4 w-6"
                />
              </button>
              <transition name="fade">
                <div
                  class="fixed inset-0 bg-gray-700 bg-opacity-25 flex items-center justify-center z-50 cursor-default"
                  v-if="deleteModal"
                >
                  <DeleteModal
                    :productId="productIdToDelete"
                    :terms="true"
                    @confirmDelete="handleConfirmDelete"
                    @closeDeleteModal="closeDeleteModal"
                  />
                </div>
              </transition>
            </div>
          </div>
          <div class="h-1/3 w-full flex 2xl:gap-3 gap-2 md:gap-3 items-center pl-2">
            <p class="text-[10px] md:text-sm text-[#04292A] font-semibold md:w-1/2">
              Pickup Window
            </p>
            <Timer class="h-4 w-6 md:w-5" v-if="product.quantity && product.quantity > 0" />
            <p
              v-if="product.quantity && product.quantity > 0"
              :class="
                product.status === 'expired' || countdownTimers[product.id!] === 'Expired'
                  ? 'text-red-500'
                  : 'text-[#FF7629]'
              "
              class="md:text-sm text-[8px] w-2/3 font-semibold"
            >
              {{ countdownTimers[product.id!] }}
            </p>
          </div>
          <div class="h-1/3 w-full items-center pl-2">
            <p class="text-[#AAAAAA] text-xs md:text-sm 2xl:text-sm font-light">
              {{ sliceDescription(product.description, 20) }}
            </p>
          </div>
        </div>
        <div class="w-1/4 h-full py-4 flex flex-col justify-between items-center">
          <h2
            class="text-[#FF7629] text-xs md:text-[18px] md:font-bold md:w-24 w-20 flex items-end justify-end pr-4 mr-2 md:mr-0"
          >
            {{ product.total_sales || 0 }} sold
          </h2>
          <h1 class="mr-1 md:mr-0 text-sm md:text-lg font-bold">
            &#8377; {{ product.reduced_price }}
          </h1>
        </div>
      </section>
    </div>
  </div>
  <div v-else class="p-10 text-center">
    <p class="text-md text-[#FF7629] font-medium w-full">No products available in shop</p>
    <Empty class="w-full h-[100px]" />
  </div>
  <!-- Pagination Controls -->
  <div
    class="flex flex-col items-center space-y-2 bg-white p-4 mt-6"
    v-if="props.loopFor !== MAX_PRODUCTS_ON_DASHBOARD && totalPages > 1"
  >
    <div class="flex flex-wrap justify-center items-center gap-2">
      <button
        @click="changePage(currentPage - 1)"
        :disabled="currentPage === 1"
        class="px-2 py-1 bg-orange-500 text-white rounded disabled:bg-gray-300 hover:bg-orange-600 transition-colors text-xs sm:text-sm"
      >
        &laquo; Prev
      </button>
      <div class="flex flex-wrap justify-center gap-1">
        <button
          v-for="page in displayPageNumbers"
          :key="page"
          @click="typeof page === 'number' ? changePage(page) : null"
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
        @click="changePage(currentPage + 1)"
        :disabled="currentPage === totalPages"
        class="px-2 py-1 bg-orange-500 text-white rounded disabled:bg-gray-300 hover:bg-orange-600 transition-colors text-xs sm:text-sm"
      >
        Next &raquo;
      </button>
    </div>
    <div class="text-xs sm:text-sm text-gray-600">Page {{ currentPage }} of {{ totalPages }}</div>
  </div>
</template>

<style scoped></style>
