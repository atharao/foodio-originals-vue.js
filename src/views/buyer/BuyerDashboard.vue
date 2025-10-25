<template>
  <div class="containerBuyer">
    <BuyerHeader />
    <div :class="dashboardClass">
      <SearchBar v-if="showSearchBar" @searchQuery="updateSearchQuery" @sortOption="updateSortOption" />
      <router-view :searchQuery="searchQuery" :sortOption="sortOption" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import BuyerHeader from '@/components/BuyerHeader.vue';
import SearchBar from '@/components/buyer/home/SearchBar.vue';
import { initUserDetails, resetUserToEmpty } from '@/components/profile/store/userStore'
import { onBeforeMount, onUnmounted } from 'vue'

const route = useRoute();

const showSearchBar = computed(() => {
  return route.meta.showSearchBar;
});

const searchQuery = ref('');
const sortOption = ref('');

const updateSearchQuery = (query) => {
  searchQuery.value = query;
};

const updateSortOption = (option) => {
  sortOption.value = option;
};

const isProfilePage = computed(() => {
  return route.path === '/buyer/profile' || route.path === '/buyer/profile/edit';
});

const dashboardClass = computed(() => {
  return isProfilePage.value ? '' : 'dashboard';
});

onBeforeMount(async () => {
  await initUserDetails()
})
onUnmounted(() => {
  resetUserToEmpty();
})
</script>

<style>
.containerBuyer {
  background-color: #FFF5F0;
  width: 100%;
}

.dashboard {
  display: flex;
  flex-direction: column;
  padding: 70px;
  gap: 40px;
  max-width: 1476px;
  background-color: white;
  min-height: calc(100vh - 83px);
  margin: 0 auto;
}

@media (max-width: 575px) {
  .dashboard {
    padding: 40px;
    gap: 60px;
  }
}
</style>
