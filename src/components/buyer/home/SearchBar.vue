<template>
  <div class="search">
    <div v-if="!hideSearchbar" class="search-container">
      <input type="text" placeholder="Search..." v-model="searchQuery" @input="handleSearchInput" class="search-input" />
      <div class="sort-container">
        <select class="sort-dropdown" v-model="selectedSortOption" @change="handleSortChange">
          <option value="">Sort by</option>
          <option value="price_low_high">Price: Low to High</option>
          <option value="price_high_low">Price: High to Low</option>
          <option value="quantity_low_high">Quantity: Low to High</option>
          <option value="quantity_high_low">Quantity: High to Low</option>
        </select>
      </div>
    </div>
    <div v-if="loading" class="loader">
      <div class="skeleton-rect" v-for="n in 12" :key="n"></div>
    </div>
    <div v-else>
      <div v-if="categories.length" class="category-buttons-container">
        <div class="category-buttons">
          <button
            v-for="(category, index) in displayedCategories"
            :key="index"
            :class="['category-button', { 'active-category': isActiveCategory(category.name) }]"
            @click="goToCategory(category.id, category.name)"
          >
            {{ category.name }}
          </button>
          <Multiselect
            v-model="selectedCategory"
            :options="extraCategories"
            label="name"
            track-by="id"
            :searchable="true"
            :close-on-select="true"
            placeholder="Categories"
            class="category-dropdown"
          />
        </div>
        <Multiselect
          v-model="selectedCategory"
          :options="categories"
          label="name"
          track-by="id"
          :searchable="true"
          :close-on-select="true"
          placeholder="Categories"
          class="category-dropdown-mobile"
        />
      </div>
      <div class="no-products" v-else>
        <p>Categories not available.</p>
      </div>
    </div>
    <div v-if="!isAllProductsPage" class="all-items-button-container">
      <button class="all-items-button" @click="goToAllProducts">Show All Items</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { getCategories } from '../../../services/buyer/category';
import Multiselect from 'vue-multiselect';
import 'vue-multiselect/dist/vue-multiselect.css';

const router = useRouter();
const route = useRoute();

const categories = ref([]);
const selectedSortOption = ref('');

const displayedCategories = ref([]);
const extraCategories = ref([]);
const selectedCategory = ref(null);

const searchQuery = ref('');
const loading = ref(true);

const lastSelectedCategory = ref(null);

const emit = defineEmits(['searchQuery', 'sortOption']);
const handleSearchInput = (event) => {
  searchQuery.value = event.target.value;
  emit('searchQuery', searchQuery.value);
};

const handleSortChange = () => {
  emit('sortOption', selectedSortOption.value);
};

const fetchCategories = async () => {
  try {
    const response = await getCategories();
    categories.value = response;

    if (categories.value.length > 7) {
      displayedCategories.value = categories.value.slice(0, 7);
      extraCategories.value = categories.value.slice(7);
    } else {
      displayedCategories.value = categories.value;
      extraCategories.value = [];
    }
  } catch (error) {
    console.error('Failed to fetch categories:', error);
  } finally {
    loading.value = false;
  }
};

const goToCategory = (categoryId, categoryName) => {
  if (lastSelectedCategory.value === categoryName) {
    router.push(`/buyer/all-products`);
    lastSelectedCategory.value = null;
  } else {
    router.push(`/buyer/category/${categoryId}/${categoryName}`);
    lastSelectedCategory.value = categoryName;
  }
};

watch(selectedCategory, (newCategory) => {
  if (newCategory) {
    goToCategory(newCategory.id, newCategory.name);
  }
});

const goToAllProducts = () => {
  router.push('/buyer/all-products');
};

onMounted(() => {
  fetchCategories();
});

watch(route, () => {
  searchQuery.value = '';
});

const isActiveCategory = (categoryName) => {
  const categoryFromUrl = route.params.name;  
  return categoryName === categoryFromUrl;
};

const isAllProductsPage = computed(() => route.path === '/buyer/all-products');
const hideSearchbar = computed(() => route.path === '/buyer/discover' || route.path === '/buyer/home');
</script>

<style scoped>
.search-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.search-input {
  flex-grow: 1;
  padding: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  border: 1px solid #ccc;
  border-radius: 25px;
  outline: none;
  border-color: hsl(182, 83%, 9%);
}

.no-products {
  text-align: center;
}

.category-buttons-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.category-buttons {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.category-button {
  border: 1px solid #ccc;
  border-color: hsl(182, 83%, 9%);
  padding: 0px 10px;
  cursor: pointer;
  white-space: nowrap;
  background: white;
  width: 80%;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  transition: background-color 0.3s;
  border-radius: 5px;
}

.category-button:hover,
.active-category {
  background-color: #5cbe8f;
  color: white;
}

.category-dropdown,
.category-dropdown-mobile {
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  border: 1px solid #ccc;
  border-color: hsl(182, 83%, 9%);
  z-index: 1000;
  border-radius: 5px;
}

.sort-dropdown {
  padding: 10px;
  background-color: white;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  border: 1px solid #ccc;
  border-color: hsl(182, 83%, 9%);
}

.all-items-button-container {
  width: 100%;
  display: flex;
  justify-content: center;
}

.all-items-button {
  padding: 8px 33px;
  width: 100%;
  background-color: hsl(182, 83%, 9%);
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.all-items-button:hover {
  background-color: #40534c;
  color: white;
}

.search {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.loader {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.skeleton-rect {
  width: 100px;
  height: 50px;
  background-color: #e5e7eb;
  border-radius: 5px;
}

@media (max-width: 575px) {
  .category-buttons {
    display: none;
  }

  .category-dropdown-mobile {
    display: block;
  }

  .search-input {
    width: 50%;
  }
}

@media (min-width: 575px) {
  .category-dropdown-mobile {
    display: none;
  }
}
</style>
