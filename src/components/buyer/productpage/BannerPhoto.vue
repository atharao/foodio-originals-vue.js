<template>
  <div class="product-header">
    <div class="availability">{{ availabilityText }}</div>
    <div class="product">
      <template v-if="loading">
        <div class="skeleton-loader"></div>
      </template>
      <template v-else>
        <img :src="productImage" alt="Product image" class="product-image" />
      </template>
    </div>
    <div class="circle-image-container">
      <img :src="brandImage" alt="Circle Image" class="circle-image" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { getProduct } from "@/services/buyer/products";
import { useToast } from "vue-toastification";

const route = useRoute();
const toast = useToast();
const availabilityText = ref("");
const productImage = ref("");
const brandImage = ref("");
const loading = ref(true);

const fetchProduct = async (productId) => {
  try {
    const productData = await getProduct(productId);
    availabilityText.value = `Only ${productData.quantity} left`;
    productImage.value = productData.images_url[0]?.image_url || "";
    brandImage.value = productData.seller.user_details.business_image_url;
  } catch (error) {
    toast.error("Error fetching product.");
  } finally {
    loading.value = false;
  }
};

const loadProductData = () => {
  const productId = route.params.id;
  loading.value = true;
  fetchProduct(productId);
};

onMounted(loadProductData);

watch(() => route.params.id, loadProductData);
</script>

<style scoped>
.product-header {
  position: relative;
}

.availability {
  position: absolute;
  top: 70px;
  left: 0px;
  background-color: hsla(22, 100%, 58%, 1);
  color: white;
  padding: 10px 10px;
  font-size: 16px;
  font-weight: bold;
  z-index: 1;
}

.product {
  aspect-ratio: 16 / 9;
  width: 100%;
  max-height: 400px;
}

.product-image {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
}

.circle-image-container {
  position: absolute;
  bottom: 50px;
  left: 50px;
  width: 90px;
  height: 90px;
  background-color: white;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
  z-index: 1;
}

.circle-image {
  width: 100%;
  height: auto;
}

.skeleton-loader {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #f0f0f0, #e0e0e0, #f0f0f0);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@media (max-width: 575px) {
  .circle-image-container {
    bottom: 15px;
    width: 50px;
    height: 50px;
  }

  .availability {
    top: 50px;
    padding: 5px 5px;
    font-size: 12px;
  }
}
</style>
