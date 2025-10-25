<template>
  <div>
    <div v-if="loading">
      <Loader />
    </div>
    <div v-else>
      <div class="boxes">
        <div class="box-1">
          <div class="info-div">
            <div v-if="product" class="magic-bag">
              <div class="data">
                <div class="details">
                  <div class="top">
                    <h1>{{ product.name }}</h1>
                    <div class="rating">
                      <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= product.rating }">★</span>
                    </div>
                  </div>
                  <div class="time">
                    <div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="24px"
                        viewBox="0 -960 960 960"
                        width="24px"
                        fill="#434343"
                      >
                        <path
                          d="m612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 320q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Z"
                        />
                      </svg>
                    </div>
                    <div class="countdown">
                      <p>{{ countdown }}</p>
                    </div>
                  </div>
                </div>
                <div class="location">
                  <img src="../../../assets/buyer/Pinicon.png" alt="location" />
                  <p>{{ product.seller.user_details.address || 'Address not found' }}</p>
                </div>
              </div>
              <div class="pricing">
                <span class="original-price">₹{{ product.original_price }}</span>
                <span class="price">₹{{ product.reduced_price }}</span>
              </div>
            </div>
            <div v-else>
              <p>No information available.</p>
            </div>
            <div class="product-details" v-if="product?.description">
              <h1>Description</h1>
              <div class="details-section">
                <p>{{ product.description }}</p>
              </div>
            </div>
            <div class="feedback">
              <h1>What other people are saying</h1>
              <div class="feedback-item" v-for="(feedback, index) in feedbacks" :key="index">
                <span :class="`icon ${feedback.icon}`">{{ feedback.iconSymbol }}</span>
                <span class="feedback-text">{{ feedback.text }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="box-2">
          <div class="ingredients">
            <h1>Ingredients & allergens</h1>
            <ul>
              <li v-for="(ingredient, index) in ingredientsList" :key="index">{{ ingredient }}</li>
            </ul>
          </div>
        </div>
      </div>
      <div class="ok-btn" v-if="product">
        <button @click="handleCartButtonClick">{{ isAddedToCart ? 'Go To Cart' : 'Add To Cart' }}
          <cartaddedwhite v-if="isAddedToCart" />
          <cartwhite v-else />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getProduct } from '@/services/buyer/products';
import { addToCartAPI } from '@/services/buyer/cartService';
import { useToast } from 'vue-toastification';
import cartaddedwhite from '../../../assets/buyer/cartaddedwhite.svg';
import cartwhite from '../../../assets/buyer/cartwhite.svg';
import Loader from '../../../components/MyLoader.vue'


const route = useRoute();
const router = useRouter();
const toast = useToast();
const product = ref(null);
const countdown = ref('');
const ingredientsList = ref([]);
const productId = ref(route.params.id);
const loading = ref(true);
const isAddedToCart = ref(false);

const feedbacks = ref([
  { icon: 'heart', iconSymbol: '❤️' },
]);

const startCountdown = () => {
  setInterval(() => {
    if (product.value) {
      const remainingTime = getTimeRemaining(product.value.expiry_time);
      countdown.value = remainingTime;
    }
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

const handleCartButtonClick = async () => {
  if (isAddedToCart.value) {
    router.push('/buyer/cart');
  } else {
    await reserveProduct();
  }
};

const reserveProduct = async () => {
  if (isAddedToCart.value) {
    toast.error('Item is already in the cart.');
    return;
  }

  if (countdown.value === 'Expired') {
    toast.error('Cannot add to cart. The item is expired.');
    return;
  }

  if (product.value.quantity === 0) {
    toast.error('Cannot add to cart. The item is out of stock.');
    return;
  }

  try {
    await addToCartAPI({ product_id: Number(productId.value), quantity: 1 });
    isAddedToCart.value = true;
    toast.success('Product added to cart successfully!');
  } catch (error) {
    toast.error('Failed to reserve product.');
  }
};

const fetchProductData = async () => {
  loading.value = true;
  try {
    const productData = await getProduct(productId.value);
    product.value = productData;
    ingredientsList.value = productData.ingredients_allergens.split(', ');
    feedbacks.value[0].text = product.value.rating
      ? `Most people rated this as ${product.value.rating} out of 5`
      : 'This product is waiting for your review!';
    startCountdown();
    isAddedToCart.value = productData.is_cart; 
  } catch (error) {
    toast.error('Error fetching product.');
  } finally {
    loading.value = false;
  }
};

onMounted(fetchProductData);

watch(route, (newRoute) => {
  productId.value = newRoute.params.id;
  fetchProductData();
});
</script>

<style scoped>
.info-div {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 50px;
}

.box-1 {
  width: 50%;
}

.box-2 {
  width: 40%;
}

.boxes {
  display: flex;
  justify-content: space-between;
  gap: 80px;
}

.ok-btn {
  margin-top: 40px;
  display: flex;
  justify-content: center;
}

button {
  background-color: hsla(22, 100%, 58%, 1);
  color: white;
  padding: 10px 15px;
  font-size: 22px;
  font-weight: 700;
  line-height: 22px;
  text-align: center;
  border-radius: 5px;
  display: flex;
  align-items: center;
  gap: 15px;
}

button:hover {
  background-color: #ff8f00;
}

button:disabled {
  background-color: #cea8bc;
  cursor: not-allowed;
}

button:active {
  transform: translateY(3px);
}

.magic-bag {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

h1 {
  font-size: 32px;
  font-weight: 600;
  line-height: 22px;
  text-align: left;
}

.details {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.data {
  display: flex;
  flex-direction: column;
  gap: 30px;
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
  color: #ffd700;
}

.reviews {
  font-size: 16px;
  color: #666;
}

.time-location {
  font-size: 16px;
  color: #666;
}

.pricing {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 30px;
  text-align: end;
}

.price {
  font-size: 24px;
  font-weight: bold;
  color: green;
  line-height: 1;
}

.location {
  display: flex;
  gap: 10px;
  align-items: center;
}

.original-price {
  font-size: 20px;
  text-decoration: line-through;
  color: black;
  line-height: 1;
}

.time {
  display: flex;
  gap: 10px;
  align-items: center;
  text-align: center;
}

.time img {
  height: 18px;
  width: 18px;
}

.time p {
  color: #ff7777;
  font-weight: bold;
  line-height: 1;
  margin-top: 2px;
}

.top {
  display: flex;
  gap: 10px;
  align-items: center;
  text-align: center;
}

.product-details {
  max-width: 742px;
  border-radius: 8px;
}

h1 {
  font-size: 24px;
  font-weight: bold;
}

.details-section {
  font-size: 18px;
  line-height: 1.6;
  color: #333;
}

.emoji {
  margin-right: 10px;
  font-size: 24px;
}

.feedback {
  display: flex;
  flex-direction: column;
  align-items: start;
}

.feedback-item {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  font-size: 24px;
  font-weight: 300;
  line-height: 22px;
  text-align: left;
}

.product-details h1,
.feedback h1 {
  font-size: 24px;
  font-weight: bold;
  line-height: 22px;
  text-align: left;
  margin-bottom: 20px;
}

.icon {
  font-size: 24px;
  margin-right: 10px;
}

.feedback-text {
  font-size: 16px;
  color: #333;
}

h2 {
  font-size: 20px;
  font-weight: 400;
  line-height: 22px;
  text-align: left;
  margin-bottom: 5px;
}

.ingredients {
  border: 1px solid hsla(22, 100%, 58%, 1);
  padding: 30px;
  border-radius: 5px;
  justify-content: center;
}

.ingredients h1 {
  margin-bottom: 10px;
}

ul {
  font-size: 20px;
  font-weight: 300;
  line-height: 22px;
  text-align: left;
  list-style: disc;
  padding-left: 20px;
}

li {
  padding: 15px 0;
}

.loader {
  text-align: center;
  font-size: 20px;
  color: #666;
}

@media (max-width: 575px) {
  .boxes {
    flex-direction: column;
    gap: 80px;
  }

  .box-2 {
    width: 100%;

    h1 {
      font-size: 22px;
    }
  }

  .magic-bag {
    flex-direction: column;
    gap: 40px;
  }

  .pricing {
    flex-direction: row;
    justify-content: left;
    gap: 220px;
  }

  .box-1 {
    width: 100%;
  }
  
  .top {
    gap: 30px;
  }
}
</style>
