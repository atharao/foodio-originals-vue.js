<template>
  <div class="famous-brands">
    <h2>Famous Brands</h2>
    <div v-if="loading" class="loader">
      <div class="skeleton-circle" v-for="n in 6" :key="n"></div>
    </div>
    <div v-else-if="brands.length === 0" class="no-brands">No brands available.</div>
    <div v-else class="brands-container">
      <div
        class="brand"
        v-for="brand in brands"
        :key="brand.id"
        @click="openStore(brand.id, brand.user_details?.business_name)"
      >
        <div class="brand-logo">
          <img
            :src="brand.user_details?.business_image_url || '../../../assets/signup/pngkey 1.png'"
            :alt="brand.user_details?.business_name || 'image'"
          />
        </div>
        <div class="brand-name">{{ brand.user_details?.business_name }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getFamousBrands } from '../../../services/home/signUp'
import { useRouter } from 'vue-router'
const router = useRouter()

const brands = ref([])
const loading = ref(true)

const fetchBrands = async () => {
  try {
    const response = await getFamousBrands()
    brands.value = response.slice(0, 6)
  } catch (error) {
    console.error('Error fetching brands:', error)
    brands.value = []
  } finally {
    loading.value = false
  }
}

function openStore(id, business_name) {
  router.push(`store-products/${id}/${business_name}`)
}

onMounted(fetchBrands)
</script>

<style scoped>
.famous-brands {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.brands-container {
  display: flex;
  justify-content: space-between;
}

.brand {
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  cursor: pointer;
}

.brand-logo {
  width: 100px;
  height: 100px;
}

.brand-logo img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 2px solid #ccc;
  object-fit: cover;
}

.brand-name {
  font-size: 14px;
  font-weight: bold;
  margin-top: 10px;
}

h2 {
  font-size: 24px;
  font-weight: 700;
  line-height: 22px;
}

.no-brands {
  text-align: center;
}

.loader {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.skeleton-circle {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background-color:#e5e7eb;
}

@media (max-width: 575px) {
  .brands-container {
    flex-direction: column;
    gap: 30px;
  }

  .brand {
    align-items: center;
  }

  .loader {
    flex-direction: column;
    align-items: center;
  }

  h2 {
    text-align: center;
  }
}
</style>
