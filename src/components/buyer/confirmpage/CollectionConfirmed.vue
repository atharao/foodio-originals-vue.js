<template>
  <div class="near-you">
    <h2>Collection Confirmed</h2>
    <ProductSkeleton v-if="loading" />
    <div v-else>
      <div v-if="nearbyItems.length">
        <div class="items">
          <div class="item" v-for="item in nearbyItems" :key="item.id">
            <div class="item-image">
              <img :src="item.images_url[0]?.image_url || 'default-image.jpg'" alt="Food image">
            </div>
            <div class="item-details">
              <div class="main-details">
                <div class="name">
                  <h3 @click="goToProductDetail(item.id)">{{ item.name }}</h3>
                  <div class="rating">
                    <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= item.rating }">★</span>
                  </div>
                </div>
                <div class="pickup-info">
                  <p>Pickup Window</p>
                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343">
                    <path d="m612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 320q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Z"/>
                  </svg>
                  <span class="time">{{ countdownTimers[item.id] }}</span>
                </div>
                <p class="description">{{ truncateDescription(item.description) }}</p>
              </div>
              <div class="item-footer">
                <span class="remaining"><b>Quantity:</b> {{ item.order_quantity }}</span>
                <span class="store"><b>Store: </b>{{ item.seller.user_details.business_name }}</span>
                <span class="address"><b>Address: </b>{{ item.seller.user_details.address || 'Address not found' }}</span>
                <span class="order-code"><b>Order Code:</b> {{ item.order_code }}</span>
                <span class="price"><b>Total Price:</b> ₹ {{ totalAmount }}</span>
              </div>
            </div>
            <div v-if="countdownTimers[item.id] === 'Expired'" class="expired-overlay">
              <p>Expired</p>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="no-products">
        <div class="no-product-image">
          <img src="../../../assets/buyer/noproductfound.png" alt="No products available" />
        </div>
        <p>No products available.</p>
      </div>
    </div>
    <div class="ok-btn">
      <button @click="viewOrders">View Orders</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router';
import { ref, onMounted } from 'vue';
import { getOrderDetails } from '@/services/buyer/orderService';
import { useToast } from "vue-toastification";
import ProductSkeleton from '@/components/seller/inmyshop/ProductSkeleton.vue';

const router = useRouter();
const route = useRoute();
const toast = useToast();
const nearbyItems = ref([]);
const countdownTimers = ref({});
const totalAmount = ref(0);
const loading = ref(true);

const goToProductDetail = (productId) => {
  router.push(`/buyer/product/${productId}`);
};

const viewOrders = () => {
  router.push(`/buyer/orders`);
};

const startCountdownTimers = () => {
  setInterval(() => {
    nearbyItems.value.forEach((item) => {
      if (item.expiry_time) {
        const remainingTime = getTimeRemaining(item.expiry_time);
        countdownTimers.value[item.id] = remainingTime;
      }
    });
  }, 1000);
};

const getTimeRemaining = (expiryTime) => {
  const total = Date.parse(expiryTime) - Date.now();
  if (total <= 0) {
    return 'Expired';
  }
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  return `${hours}h ${minutes}m ${seconds}s`;
};

const fetchOrderProducts = async () => {
  loading.value = true;
  try {
    const orderIds = JSON.parse(route.query.orders || '[]');
    const products = [];
    for (const orderId of orderIds) {
      const orderDetails = await getOrderDetails(orderId);
      orderDetails.order_details.forEach(detail => {
        products.push({ 
          ...detail.product,
          order_code: orderDetails.order_code, 
          order_quantity: detail.quantity 
        });
      });
      totalAmount.value = orderDetails.total_amount;
    }
    nearbyItems.value = products;
    startCountdownTimers();
  } catch (error) {
    toast.error('Error fetching products.');
  } finally {
    loading.value = false;
  }
};

const truncateDescription = (description) => {
  const words = description.split(' ');
  return words.length > 50 ? words.slice(0, 50).join(' ') + '...' : description;
};

onMounted(fetchOrderProducts);
</script>

<style scoped>
.near-you {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.items {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.item {
  display: flex;
  background: #fff;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;
  justify-content: space-between;
  position: relative;
}

.expired-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  font-size: 24px;
  font-weight: bold;
  border-radius: 8px;
}

.item-image {
  width: 300px;
  aspect-ratio: 2/1;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-details {
  display: flex;
  padding: 5px 20px 5px 30px;
  justify-content: space-between;
  width: 75%;
  align-items: center;
  gap: 20px;
}

.item-details h3 {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
}

.rating {
  display: flex;
  gap: 2px;
}

.rating .star {
  font-size: 18px;
  color: #ccc;
}

.rating .star.filled {
  color: #FFD700;
}

.pickup-info {
  font-size: 14px;
  display: flex;
  gap: 15px;
  align-items: center;
}

.pickup-info img {
  height: 18px;
  width: 18px;
}

.time {
  font-weight: bold;
  color:#FF7777;
}

.description {
  font-size: 14px;
  color: #666;
}

.item-footer {
  display: flex;
  flex-direction: column;
  align-items: end;
  justify-content: space-between;
  gap: 10px;
  text-align: end;
  width: 35%;
}

.main-details {
  flex-direction: column;
  display: flex;
  gap: 10px;
}

.price {
  font-size: 16px;
  color: green;
  font-weight: bold;
}

.name {
  display: flex;
  gap: 10px;
  align-items: center;
}

.name h3:hover {
  color: #FF7777;
}

h2 {
  font-size: 40px;
  font-weight: 860;
  color: hsla(183, 98%, 22%, 1);
  text-align: center;
}

.ok-btn {
  display: flex;
  justify-content: center;
}

button {
  background-color: #FF6C22;
  color: white;
  padding: 10px 15px;
  font-size: 18px;
  font-weight: 700;
  line-height: 22px;
  text-align: center;
  border-radius: 5px;
}

button:hover {
  background-color: #FF9800;
}

button:active {
  transform: translateY(3px);
}

.no-products {
  text-align: center;
}

.no-product-image {
  display: flex;
  justify-content: center;
}

.loader {
  text-align: center;
  font-size: 20px;
  color: #666;
}

@media (max-width: 575px) {
  .item {
    flex-direction: column;
  }

  .item-image {
    width: 100%;
  }

  .item-details {
    flex-direction: column;
    width: 100%;
    gap: 20px;
  }

  .item-footer {
    align-items: center;
    width: 100%;
    text-align: center;
  }

  .main-details {
    align-items: center;
    text-align: center;
  }

  .name h3 {
    font-size: 13px;
  }

  .pickup-info {
    font-size: 12px;
  }

  h2 {
    text-align: center;
  }
}
</style>
