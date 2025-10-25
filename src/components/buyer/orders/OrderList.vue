<template>
  <div class="near-you">
    <h2>Ordered Items</h2>
    <ProductSkeleton v-if="loading" />
    <div v-else>
      <div v-if="orderedItems.length">
        <div class="items">
          <div class="item" v-for="item in orderedItems" :key="item.product.id">
            <div class="item-image">
              <img :src="item.product.images_url[0]?.image_url" alt="Food image">
            </div>
            <div class="item-details">
              <div class="main-details">
                <div class="name">
                  <h3 @click="goToProductDetail(item.product.id)">{{ item.product.name }}</h3>
                  <div class="rating">
                    <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= item.product.mergedRating }">★</span>
                  </div>
                </div>
                <div v-if="orderStatus === 'pending'" class="pickup-info">
                  <p>Pickup Window</p>
                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343">
                    <path d="m612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 320q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Z"/>
                  </svg>
                  <span class="time">{{ countdownTimers[item.product.id] }}</span>
                </div>
                <span v-if="orderStatus === 'completed'" class="time">Order Collected </span>
                <p class="description">{{ item.product.truncatedDescription }}</p>
              </div>
              <div class="item-footer">
                <span class="remaining"><b>Quantity:</b> {{ item.quantity }}</span>
                <span class="remaining"><b>Store:</b> {{ item.product.seller.user_details.business_name }}</span>
                <span class="remaining"><b>Address:</b> {{ item.product.seller.user_details.address || 'Address not found' }}</span>
                <span class="price"><b>Total Price:</b> ₹ {{ totalPrice }}</span>
                <div v-if="orderStatus === 'completed'" class="review-button" @click="openReviewModal(item.product)">
                  <write/>
                  <button>{{ hasReview(item.product.id) ? 'Edit Review' : 'Add Review' }}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="no-products">
        <div class="no-product-image">
          <img src="../../../assets/buyer/noproductfound.png" alt="" />
        </div>
        <p>No products available.</p>
      </div>
    </div>
    <div v-if="showReviewModal" class="review-modal">
      <div class="modal-content">
        <h3>How would you rate this product?</h3>
        <StarRating @update:rating="setRating" :increment="1" :star-size="30" v-model:rating="rating" />
        <p>Please share your opinion about the product</p>
        <textarea v-model="reviewText" placeholder="Your review"></textarea>
        <button @click="submitReview" class="send-review">{{ editMode ? 'Update Review' : 'Send Review' }}</button>
        <button @click="closeReviewModal" class="close">Close</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router';
import { ref, onMounted } from 'vue';
import { getOrderDetails } from '@/services/buyer/orderService';
import { getReviews, submitReviewAPI } from '@/services/buyer/reviewService';
import { useToast } from "vue-toastification";
import StarRating from 'vue-star-rating';
import ProductSkeleton from '@/components/seller/inmyshop/ProductSkeleton.vue';
import write from '../../../assets/buyer/write.svg';

const router = useRouter();
const route = useRoute();
const toast = useToast();
const orderedItems = ref([]);
const countdownTimers = ref({});
const showReviewModal = ref(false);
const currentItem = ref(null);
const rating = ref(0);
const reviewText = ref('');
const loading = ref(true);
const orderStatus = ref('');
const totalPrice = ref('');
const editMode = ref(false);
const reviews = ref([]);

const truncatedDescription = (description) => {
  if (!description) return '';
  return description.length > 50 ? `${description.slice(0, 50)}...` : description;
};

const fetchOrderDetails = async () => {
  try {
    const orderId = route.params.id;
    const response = await getOrderDetails(orderId);
    orderedItems.value = response.order_details.map(detail => ({
      ...detail,
      product: {
        ...detail.product,
        rating: detail.product.rating || 0,
        truncatedDescription: truncatedDescription(detail.product.description)
      }
    }));
    orderStatus.value = response.status;
    totalPrice.value = response.total_amount;
    await fetchReviews();
    startCountdownTimers();
  } catch (error) {
    console.error('Failed to fetch order details:', error);
    toast.error('Error fetching order details.');
  } finally {
    loading.value = false;
  }
};

const fetchReviews = async () => {
  try {
    reviews.value = await getReviews();
    reviews.value.forEach(review => {
      const product = orderedItems.value.find(item => item.product.id === review.product_id);
      if (product) {
        product.product.mergedRating = parseFloat(review.rating);
      }
    });
  } catch (error) {
    console.error('Failed to fetch reviews:', error);
    toast.error('Error fetching reviews.');
  }
};

const hasReview = (productId) => {
  return reviews.value.some(review => review.product_id === productId);
};

onMounted(fetchOrderDetails);

const goToProductDetail = (productId) => {
  router.push(`/buyer/product/${productId}`);
};

const openReviewModal = (product) => {
  currentItem.value = product;
  const existingReview = reviews.value.find(review => review.product_id === product.id);
  if (existingReview) {
    editMode.value = true;
    rating.value = existingReview.rating;
    reviewText.value = existingReview.message;
  } else {
    editMode.value = false;
    rating.value = 0;
    reviewText.value = '';
  }
  showReviewModal.value = true;
};

const closeReviewModal = () => {
  showReviewModal.value = false;
  rating.value = 0;
  reviewText.value = '';
};

const setRating = (starRating) => {
  rating.value = starRating;
};

const submitReview = async () => {
  try {
    const reviewData = {
      product_id: currentItem.value.id,
      rating: rating.value,
      message: reviewText.value
    };
    await submitReviewAPI(reviewData);
    toast.success('Review submitted successfully.');
    currentItem.value.mergedRating = rating.value;
    fetchReviews();
    closeReviewModal();
  } catch (error) {
    console.error('Failed to submit review:', error);
    toast.error('Failed to submit review.');
  }
};

const startCountdownTimers = () => {
  setInterval(() => {
    orderedItems.value.forEach((item) => {
      if (item.product.expiry_time) {
        const remainingTime = getTimeRemaining(item.product.expiry_time);
        countdownTimers.value[item.product.id] = remainingTime;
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

.no-product-image {
  display: flex;
  justify-content: center;
}

.no-products {
  text-align: center;
}

.item {
  display: flex;
  background: #fff;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
  justify-content: space-between;
  position: relative;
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
  padding: 5px 20px 10px 30px;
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

.reviews {
  font-size: 14px;
  color: #666;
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
  color: #FF7777;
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
  width: 35%;
  text-align: end;
}

.review-button {
  background-color: #FF6C22;
  color: white;
  padding: 4px 7px;
  cursor: pointer;
  border-radius: 5px;
  font-size: small;
  display: flex;
  gap: 5px;
  align-items: center;
  text-align: center;
}

.review-button:hover {
  background-color: #FF9800;
}

.review-button:active {
  transform: translateY(3px);
}

.review-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 300px;
  text-align: center;
}

.modal-content p {
  font-size: small;
  margin-top: 10px;
}

.star-rating {
  display: flex;
  justify-content: center;
  gap: 5px;
}

.star-rating img {
  cursor: pointer;
  width: 24px;
  height: 24px;
}

textarea {
  width: 100%;
  height: 80px;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 5px;
  resize: none;
}

.send-review {
  background-color: #FFCBCB;
  color: black;
  padding: 3px 7px;
  border: none;
  cursor: pointer;
  border-radius: 5px;
  font-size: small;
  gap: 5px;
  align-items: center;
}

.close {
  background-color: #EF5A6F;
  color: white;
  padding: 3px 7px;
  border: none;
  cursor: pointer;
  border-radius: 5px;
  font-size: small;
  gap: 5px;
  align-items: center;
}

.vue-star-rating {
  justify-content: center;
}

h2 {
  font-size: 40px;
  font-weight: 860;
  color: hsla(183, 98%, 22%, 1);
  text-align: center;
}

.price {
  font-size: 16px;
  color: green;
  font-weight: bold;
}

.loader {
  text-align: center;
  font-size: 20px;
  color: #666;
}

.main-details {
  flex-direction: column;
  display: flex;
  gap: 10px;
}

.name {
  display: flex;
  gap: 10px;
  align-items: center;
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
