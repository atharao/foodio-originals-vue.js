<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import MenuIcon from '../../../assets/seller/dashboard/myshop/Menu icon.svg'
import DownArrow from '../../../assets/seller/dashboard/myshop/Drop down icon.svg'
import InMyShop from '../inmyshop/InMyShop.vue'
import DeleteModal from '../deleteproduct/DeleteModal.vue'
import AddIcon from '../../../assets/seller/dashboard/Add icon.svg'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchQuery = ref<string>('')
const selectedSortOption = ref<string>('')
const sortDropdownOpen = ref<boolean>(false)
const sortOptions = [
  'Sort by in stock products',
  'Sort by expired products',
  'Sort by price low to high',
  'Sort by price high to low'
]

const filterSelected = ref<string>('Sort by')
const toggleSortDropdown = () => {
  sortDropdownOpen.value = !sortDropdownOpen.value
}

const deleteModal = ref<boolean>(false)

function toggleDeleteModal() {
  deleteModal.value = !deleteModal.value
}
watch(deleteModal, (newVal) => {
  if (newVal) {
    document.body.classList.add('overflow-hidden')
  } else {
    document.body.classList.remove('overflow-hidden')
  }
})

const handleSearchInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  searchQuery.value = target.value
}

const selectSortOption = (option: string) => {
  selectedSortOption.value = option
  filterSelected.value = option
  sortDropdownOpen.value = false
}

const dropdownRef = ref<HTMLElement | null>(null)

const closeSortDropdown = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    sortDropdownOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', closeSortDropdown)
})

onUnmounted(() => {
  document.removeEventListener('click', closeSortDropdown)
})

function moveToAddProducts() {
  router.push('/seller/add-products')
}
</script>

<template>
  <div class="w-full bg-[#FFF5F0] p-6">
    <div class="p-4 bg-white">
      <!-- Heading -->
      <div class="w-full flex justify-between items-center">
        <h1 class="text-3xl md:text-3xl font-bold mb-4 p-4">My Shop</h1>
        <button
          class="text-xs md:text-lg mb-4 w-[200px] h-[50px] flex items-center justify-center gap-2 bg-white shadow-custom"
          @click="moveToAddProducts"
        >
          <AddIcon />Add new food item
        </button>
      </div>

      <!-- Search and Filters -->
      <div class="flex justify-evenly items-center mb-4 gap-2">
        <input
          type="text"
          placeholder="Search here"
          class="border p-2 rounded w-5/6"
          @input="handleSearchInput"
        />
        <div class="flex space-x-4">
          <div class="relative" ref="dropdownRef">
            <MenuIcon
              class="absolute bottom-3 left-2 cursor-pointer hidden md:block"
              @click="toggleSortDropdown"
            />
            <DownArrow
              class="absolute bottom-4 right-3 cursor-pointer hidden md:block"
              @click="toggleSortDropdown"
            />
            <button
              @click="toggleSortDropdown"
              class="border p-2 rounded w-24 md:w-64 hover:bg-gray-100 text-xs md:text-base"
            >
              {{ filterSelected }}
            </button>
            <div
              v-if="sortDropdownOpen"
              class="absolute mt-2 md:w-44 w-28 bg-white border rounded shadow z-50"
            >
              <button
                v-for="option in sortOptions"
                :key="option"
                @click="selectSortOption(option)"
                class="block hover:bg-gray-100 text-xs md:text-sm border-b-2 md:w-44 w-28 h-12"
              >
                {{ option }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Food Items -->
      <div class="gap-10 py-10 h-fit">
        <InMyShop
          :loopFor="1"
          :searchQuery="searchQuery"
          :selectedSortOption="selectedSortOption"
        />
      </div>
    </div>
    <transition name="fade">
      <div
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        v-if="deleteModal"
      >
        <DeleteModal @closeDeleteModal="toggleDeleteModal" />
      </div>
    </transition>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
