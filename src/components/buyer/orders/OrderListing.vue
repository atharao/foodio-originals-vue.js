<template>
  <div class="order-list-container">
    <h2>Orders</h2>
    <OrderListSkeleton v-if="loading" />
    <div v-else>
      <div v-if="orders.length">
        <table class="order-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Order Code</th>
              <th>Date</th>
              <th>Status</th>
              <th>Total Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(order, index) in orders" :key="order.id" @click="goToOrderDetail(order.id)" class="order-row">
              <td>{{ index + 1 + (pagination.page - 1) * pagination.offset }}</td>
              <td>{{ order.order_code }}</td>
              <td>{{ new Date(order.created_at).toLocaleDateString() }}</td>
              <td><div :class="`status status-${order.status.toLowerCase()}`">{{ order.status }}</div></td>
              <td><div class="price">₹ {{ order.total_amount }}</div></td>
            </tr>
          </tbody>
        </table>
        <div v-if="pagination.totalPages > 1" class="pagination-controls">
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
      <div v-else class="no-products">
        <div class="no-product-image">
          <img
          src="../../../assets/buyer/noorders.jpeg"
          alt=""
          />
        </div>
        <p>No orders found.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import { getOrders } from '@/services/buyer/orderService';
import { useToast } from 'vue-toastification';
import OrderListSkeleton from '@/components/buyer/orders/OrderListSkeleton.vue'


const router = useRouter();
const toast = useToast();
const orders = ref([]);
const pagination = reactive({
  page: 1,
  offset: 15,
  totalPages: 1,
});
const loading = ref(true);

onMounted(async () => {
  await fetchOrders();
});

const fetchOrders = async (page = 1) => {
  loading.value = true;
  try {
    const response = await getOrders(page, pagination.offset);
    orders.value = response.items;
    pagination.totalPages = Math.ceil(response.totalItems / pagination.offset);
    pagination.page = page;
  } catch (error) {
    toast.error('Error fetching orders: ' + error.message);
  } finally {
    loading.value = false;
  }
};

const changePage = page => {
  pagination.page = page;
  fetchOrders(page);
};

const previousPage = () => {
  if (pagination.page > 1) {
    pagination.page--;
    fetchOrders(pagination.page);
  }
};

const nextPage = () => {
  if (pagination.page < pagination.totalPages) {
    pagination.page++;
    fetchOrders(pagination.page);
  }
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

const goToOrderDetail = (orderId) => {
  router.push(`/buyer/orders/${orderId}`);
};
</script>

<style scoped>
.order-list-container {
  font-family: Arial, sans-serif;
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

.no-products{
  text-align: center;
}

.order-table {
  width: 100%;
  border-collapse: collapse;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  overflow: hidden;
  margin-top: 30px;
}

.order-table * {
  text-decoration: none !important;
}

.order-table th, .order-table td {
  padding: 15px;
  text-align: center;
  border-bottom: 1px solid #eee;
}

.order-table th {
  background-color: #f4f4f4;
}

.order-table tr:last-child td {
  border-bottom: none;
}

.status {
  display: inline-block;
  border-radius: 5px;
  text-transform: capitalize;
  color: white;
  text-align: center;
  padding: 3px 10px;
}

.status-pending {
  background-color: #ffc107; 
}

.status-completed {
  background-color: #28a745; 
}

.status-rejected {
  background-color: #dc3545;
}

.status-expired {
  background-color: #6c757d;
}

.status-unclaimed {
  background-color: #17a2b8;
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

h2 {
  font-size: 40px;
  font-weight: 860;
  color: hsla(183, 98%, 22%, 1);
  text-align: center;
}

.price {
  color: green;
  font-weight: bold;
}

.order-row:hover {
  background-color: #f4f4f4;
  cursor: pointer;
}

@media (max-width: 575px) {
  .order-table th, .order-table td {
    font-size: 10px;
    padding: 5px;
    text-align: center;
    border-bottom: 1px solid #eee;
  }

  .status {
    border-radius: 5px;
    padding: 2px 5px;
  }

  .pagination-controls button {
    font-size: small;
  }
}
</style>
