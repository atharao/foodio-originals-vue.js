<template>
  <div class="near-you">
    <h2>Near You</h2>
    <ProductSkeleton v-if="loading" />
    <div v-else>
      <div v-if="nearbyItems.length" class="items">
        <div class="item" v-for="item in nearbyItems" :key="item.id">
          <div class="item-image">
            <img :src="item.images_url[0]?.image_url" alt="Food image" />
          </div>
          <div class="item-details">
            <div class="main-details">
              <div class="name">
                <h3 @click="goToProductDetail(item.id)">{{ item.name }}</h3>
                <div class="rating">
                  <span
                    v-for="n in 5"
                    :key="n"
                    class="star"
                    :class="{ filled: n <= item.rating }"
                    >★</span
                  >
                </div>
              </div>
              <div class="pickup-info">
                <p>Pickup Window</p>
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
                <span class="time">{{ countdownTimers[item.id] }}</span>
              </div>
              <p class="description">{{ truncateDescription(item.description) }}</p>
            </div>
            <div class="item-footer">
              <span v-if="!item.addedToCart" class="remaining"
                >{{ item.maxQuantity - item.selectedQuantity }} remaining</span
              >
              <div class="icons">
                <div
                  :class="['icon-fav', { 'added-to-fav': item.favourite }]"
                  @click="toggleFavourite(item)"
                >
                  <favourite />
                </div>
                <div v-if="!item.addedToCart" class="quantity-controls">
                  <button @click="decreaseQuantity(item)">-</button>
                  <span>{{ item.selectedQuantity }}</span>
                  <button @click="increaseQuantity(item)">+</button>
                </div>
                <div
                  :class="['icon-cart', { 'added-to-cart': item.addedToCart }]"
                  @click="handleCartClick(item)"
                  @mouseover="showTooltip(item)"
                  @mouseout="hideTooltip(item)"
                >
                  <cartadded v-if="item.addedToCart"/>
                  <cart v-else/>
                  <span v-if="item.addedToCart && item.showTooltip" class="tooltip">Go to cart</span>
                </div>
              </div>
              <span class="price">₹ {{ item.reduced_price }}</span>
            </div>
          </div>
          <div v-if="countdownTimers[item.id] === 'Expired'" class="expired-overlay">
            <p>Expired</p>
          </div>
        </div>
      </div>
      <div v-else class="no-products">
        <div class="no-product-image">
          <img
          src="../../../assets/buyer/noproductfound.png"
          alt=""
          />
        </div>
        <p>No products available.</p>
      </div>
      <div v-if="nearbyItems.length && pagination.totalPages > 1" class="pagination-controls">
        <button @click="previousPage" :disabled="pagination.page === 1">&laquo; Prev</button>
        <div class="page-numbers">
          <button
            v-for="num in displayPageNumbers"
            :key="num"
            @click="typeof num === 'number' ? changePage(num) : null"
            :class="{ active: num === pagination.page, disabled: typeof num !== 'number' }"
          >
            {{ num }}
          </button>
        </div>
        <button @click="nextPage" :disabled="pagination.page >= pagination.totalPages">Next &raquo;</button>
      </div>
      <div v-if="pagination.totalPages > 1" class="w-full items-center justify-center flex mt-3 text-xs sm:text-sm text-gray-600">Page {{ pagination.page }} of {{ pagination.totalPages }}</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { ref, reactive, onMounted, computed, watch } from "vue";
import { getStoreLocations } from "@/services/buyer/storeService";
import { getProductsByStoreId } from "@/services/buyer/productService";
import { addToCartAPI } from "@/services/buyer/cartService";
import {
  addToFavouriteAPI,
  removeFromFavouriteAPI,
} from "@/services/buyer/favouriteService";
import { useToast } from "vue-toastification";
import cart from "../../../assets/buyer/cart.svg";
import favourite from "../../../assets/buyer/favourite.svg";
import cartadded from "../../../assets/buyer/cartadded.svg";
import ProductSkeleton from '@/components/seller/inmyshop/ProductSkeleton.vue'


const props = defineProps({
  searchQuery: {
    type: String,
    default: ''
  },
  sortOption: {
    type: String,
    default: ''
  }
});

const router = useRouter();
const toast = useToast();
const nearbyItems = ref([]);
const countdownTimers = ref({});
const loading = ref(true);
const pagination = reactive({
  page: 1,
  offset: 15,
  totalPages: 1,
});
const sellerIds = ref([]);

const goToProductDetail = (productId) => {
  router.push(`/buyer/product/${productId}`);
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
    return "Expired";
  }
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  return `${hours}h ${minutes}m ${seconds}s`;
};

const fetchSellers = async () => {
  try {
    const sellers = await getStoreLocations();
    sellerIds.value = sellers.map((seller) => seller.user_details.user_id);
  } catch (error) {
    toast.error("Error fetching sellers.");
  }
};

const fetchProducts = async (page = 1) => {
  loading.value = true;
  try {
    const allProducts = [];
    const sortParams = getSortParams(props.sortOption);
    for (const sellerId of sellerIds.value) {
      const response = await getProductsByStoreId(
        sellerId,
        page,
        pagination.offset,
        props.searchQuery,
        sortParams.sortBy,
        sortParams.sortOrder
      );
      allProducts.push(...response.items);
      pagination.totalPages = Math.max(pagination.totalPages, response.totalPages);
    }
    nearbyItems.value = allProducts
      .filter((product) => product.quantity > 0)
      .map((product) => ({
        ...product,
        description: truncateDescription(product.description),
        selectedQuantity: 0,
        maxQuantity: product.quantity,
        favourite: product.is_favourite,
        addedToCart: product.is_cart,
        showTooltip: false
      }));
    pagination.page = page;
    startCountdownTimers();
  } catch (error) {
    toast.error("Error fetching products.");
  } finally {
    loading.value = false;
  }
};

const getSortParams = (sortOption) => {
  switch (sortOption) {
    case 'price_low_high':
      return { sortBy: 'reduced_price', sortOrder: 'ASC' };
    case 'price_high_low':
      return { sortBy: 'reduced_price', sortOrder: 'DESC' };
    case 'quantity_low_high':
      return { sortBy: 'quantity', sortOrder: 'ASC' };
    case 'quantity_high_low':
      return { sortBy: 'quantity', sortOrder: 'DESC' };
    default:
      return {};
  }
};

onMounted(async () => {
  await fetchSellers();
  await fetchProducts();
});

watch([() => props.searchQuery, () => props.sortOption], () => fetchProducts(pagination.page));

const toggleFavourite = async (item) => {
  try {
    if (item.favourite) {
      await removeFromFavouriteAPI(item.id);
      item.favourite = false;
      toast.success(`Removed from favourites: ${item.name}`);
    } else {
      await addToFavouriteAPI(item.id);
      item.favourite = true;
      toast.success(`Added to favourites: ${item.name}`);
    }
  } catch (error) {
    toast.error("Failed to update favourites.");
  }
};

const handleCartClick = (item) => {
  if (item.addedToCart) {
    router.push('/buyer/cart');
  } else {
    addToCart(item);
  }
};

const addToCart = async (item) => {
  if (item.selectedQuantity === 0) {
    toast.error("Please select at least one quantity.");
    return;
  }
  try {
    await addToCartAPI({ product_id: item.id, quantity: item.selectedQuantity });
    item.addedToCart = true;
    toast.success(`Added to cart: ${item.name} (Quantity: ${item.selectedQuantity})`);
  } catch (error) {
    toast.error("Failed to add to cart.");
  }
};

const showTooltip = (item) => {
  if (item.addedToCart) {
    item.showTooltip = true;
  }
};

const hideTooltip = (item) => {
  item.showTooltip = false;
};

const increaseQuantity = (item) => {
  if (item.selectedQuantity < item.maxQuantity) {
    item.selectedQuantity++;
  }
};

const decreaseQuantity = (item) => {
  if (item.selectedQuantity > 0) {
    item.selectedQuantity--;
  }
};

const previousPage = () => {
  if (pagination.page > 1) {
    pagination.page--;
    fetchProducts(pagination.page);
  }
};

const nextPage = () => {
  if (pagination.page < pagination.totalPages) {
    pagination.page++;
    fetchProducts(pagination.page);
  }
};

const changePage = (page) => {
  pagination.page = page;
  fetchProducts(page);
};

const displayPageNumbers = computed(() => {
  const range = [];
  range.push(1);

  if (pagination.page > 3) {
    range.push('...');
  }
  if (pagination.page > 2) {
    range.push(pagination.page - 1);
  }
  if (pagination.page !== 1) {
    range.push(pagination.page);
  }
  if (pagination.page < pagination.totalPages - 1) {
    range.push(pagination.page + 1);
  }
  if (pagination.page < pagination.totalPages - 2) {
    range.push('...');
  }
  if (pagination.totalPages !== 1 && !range.includes(pagination.totalPages)) {
    range.push(pagination.totalPages);
  }
  return range;
});

const truncateDescription = (description) => {
  return description.length > 50 ? description.slice(0, 50) + "..." : description;
};
</script>

<style scoped>
.near-you {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.no-products {
  text-align: center;
}

.items {
  display: flex;
  flex-direction: column;
  gap: 20px;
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

.item.expired {
  background: #f5f5f5;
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
  color: #ffd700;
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
  color: #ff7777;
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
  gap: 20px;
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
  color: #ff7777;
}

h2 {
  font-size: 40px;
  font-weight: 860;
  color: hsla(183, 98%, 22%, 1);
  text-align: center;
}

.icons {
  display: flex;
  gap: 30px;
  position: relative;
}

.icon-fav,
.icon-cart {
  border-radius: 20px;
  align-items: center;
  cursor: pointer;
  padding: 6px;
}

.added-to-cart {
  background-color: #cea8bc;
}

.added-to-fav {
  background-color: #cea8bc;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.quantity-controls button {
  background-color: white;
  border: none;
  padding: 0px 10px;
  cursor: pointer;
  font-weight: bold;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.quantity-controls span {
  font-size: 14px;
}

.tooltip {
  visibility: hidden;
  color: black;
  text-align: end;
  position: absolute;
  z-index: 1;
  bottom: 0; 
  left: 0;
  margin-bottom: 38px;
  opacity: 0;
  transition: opacity 0.1s;
  font-size: medium;
  color: #921A40;
  width: 100%;
  font-weight: bold;
}

.icon-cart:hover .tooltip {
  visibility: visible;
  opacity: 1;
}

.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 40px;
}

.pagination-controls button {
  color: white;
  padding: 3px 8px;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  border-radius: 5px;
  background-color: coral;
}

.pagination-controls button:disabled {
  color: white;
  cursor: not-allowed;
  background-color:#ccc;

}

.pagination-controls button:active {
  transform: translateY(3px);
}

.page-numbers {
  display: flex;
  gap: 5px;
}

.page-numbers button {
  background-color: white;
  padding: 3px 8px;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  color: black;
}

.page-numbers button.active {
  color: white;
  background-color: coral;
}

.page-numbers button.disabled {
  cursor: not-allowed;
}

.loader {
  text-align: center;
  font-size: 20px;
  color: #666;
}

.no-product-image{
  display: flex;
  justify-content: center;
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
