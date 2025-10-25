<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue'
import {
  getCartItems,
  updateCartItem,
  deleteCartItem,
  confirmOrder
} from '../../../services/buyer/cart'
import { useRouter } from 'vue-router'
import type { Cart } from '../../../services/buyer/cart'
import { useToast } from 'vue-toastification'
import DeleteModal from '../../../components/seller/deleteproduct/DeleteModal.vue'
import Timer from '../../../assets/seller/dashboard/timer.svg'
import ComfirmationModal from '../../../components/buyer/addtocart/PlaceOrder.vue'
import CartSkeleton from '../../../components/seller/tables/TableSkeleton.vue'
import MyLoader from '../../../components/MyLoader.vue'

const router = useRouter()
const toast = useToast()
const myCart = ref<Cart>()
let loading = ref<boolean>(true)
const showDeleteModal = ref<boolean>(false)
const showConfirmationModal = ref<boolean>(false)
const selectedProductId = ref<number>()
const totalQuantity = ref<number>()
const countdownTimers = ref<{ [key: number]: string }>({})
const areProductsExpired = ref<boolean>(false)
const isLoading = ref<boolean>(false)

const fetchCartItems = async () => {
  try {
    myCart.value = await getCartItems()
    startCountdownTimers()
    totalProductsInCart()
    productImageHandler()
  } catch (error) {
    console.error('Failed to fetch cart items:', error)
  } finally {
    loading.value = false
  }
}

function totalProductsInCart() {
  if (myCart.value && myCart.value.cart_items.length > 0) {
    totalQuantity.value = myCart.value!.cart_items.reduce(
      (acc: number, item: any) => acc + item.quantity,
      0
    )
  } else {
    totalQuantity.value = 0
  }
}

function productImageHandler() {
  if (myCart.value) {
    for (const products of myCart.value.cart_items) {
      if (products.product?.images_url && products.product.images_url.length > 0) {
        products.product['image_url'] = products.product.images_url[0].image_url
      }
    }
  }
}

watch(showDeleteModal, (newVal) => {
  if (newVal) {
    document.body.classList.add('overflow-hidden')
  } else {
    document.body.classList.remove('overflow-hidden')
  }
})

onMounted(() => {
  fetchCartItems()
})

const savings = computed(() => {
  if (!myCart.value || !myCart.value.cart_items) return 0
  return myCart.value.cart_items.reduce((acc: number, item: any) => {
    const originalPrice = parseFloat(item.product.original_price)
    const reducedPrice = parseFloat(item.product.reduced_price)
    const quantity = item.quantity
    return acc + (originalPrice - reducedPrice) * quantity
  }, 0)
})

const originalPrice = computed(() => {
  if (!myCart.value || !myCart.value.cart_items) return 0
  return myCart.value.cart_items.reduce((acc: number, item: any) => {
    const originalPrice = parseFloat(item.product.original_price)
    const quantity = item.quantity
    return acc + originalPrice * quantity
  }, 0)
})

const totalPrice = computed(() => {
  const originalPriceValue = originalPrice.value || 0
  const savingsValue = savings.value || 0
  return originalPriceValue - savingsValue
})

const updateQuantity = async (product_id: number, quantity: number) => {
  try {
    isLoading.value = true
    await updateCartItem(product_id, quantity)
    fetchCartItems()
  } catch (error) {
    toast.error('Stock is over for this product')
  } finally {
    isLoading.value = false
  }
}

const removeItem = async (product_id: number) => {
  try {
    isLoading.value = true
    await deleteCartItem(product_id, 0)
    toast.success('Item deleted')
    fetchCartItems()
  } catch (error) {
    toast.error('Failed to delete product')
    console.error('Failed to delete cart item:', error)
  } finally {
    isLoading.value = false
  }
}

const decrementQuantity = (cartItem: Cart['cart_items'][0]) => {
  const newQuantity = cartItem.quantity - 1
  if (newQuantity === 0) {
    selectedProductId.value = cartItem.product_id
    showDeleteModal.value = true
  } else {
    updateQuantity(cartItem.product.id, newQuantity)
  }
}

const incrementQuantity = (cartItem: Cart['cart_items'][0]) => {
  if (cartItem.quantity >= cartItem.product.quantity) {
    toast.error('Out of stock')
  } else {
    updateQuantity(cartItem.product.id, cartItem.quantity + 1)
  }
}

const closeDeleteModal = () => {
  showDeleteModal.value = false
}

const confirmDelete = (productId: number) => {
  if (productId) {
    removeItem(productId)
  }
  showDeleteModal.value = false
}

//confirm order
const toggleOrderConfirmationModal = () => {
  const countOfExpiredProducts = ref<number>(0)
  if (myCart.value && myCart.value.cart_items) {
    myCart.value!.cart_items.forEach((product) => {
      if (
        (product.product.expiry_time &&
          getTimeRemaining(product.product.expiry_time) === 'Expired') ||
        product.product.quantity - product.quantity < 0
      ) {
        countOfExpiredProducts.value++
      }
    })
  }
  if (countOfExpiredProducts.value === 0) {
    showConfirmationModal.value = !showConfirmationModal.value
  } else {
    areProductsExpired.value = true
  }
}

const toggleAreProductsExpired = () => {
  areProductsExpired.value = !areProductsExpired.value
}

const confirmOrderHandler = async () => {
  if (myCart.value?.id) {
    try {
      isLoading.value = true
      const response = await confirmOrder(myCart.value.id)
      let orderIds = []
      if (response.data) {
        orderIds = response.data.map((order: any) => order.order_details[0].order_id)
      }
      toast.success('Order placed successfully!')
      router.push({ path: '/buyer/confirmation', query: { orders: JSON.stringify(orderIds) } })
    } catch (error) {
      toast.error('Failed to confirm order, please try again.')
      console.error('Failed to confirm order:', error)
    } finally {
      showConfirmationModal.value = false
      isLoading.value = false
    }
  }
}

//timer
function startCountdownTimers() {
  setInterval(() => {
    if (myCart.value && myCart.value.cart_items.length > 0) {
      myCart.value.cart_items.forEach((product) => {
        if (product.product.expiry_time) {
          const remainingTime = getTimeRemaining(product.product.expiry_time)
          countdownTimers.value[product.product.id!] = remainingTime
        }
      })
    }
  }, 1000)
}

function getTimeRemaining(expiryTime: string) {
  const total = Date.parse(expiryTime) - Date.now()
  if (total <= 0) {
    return 'Expired'
  }
  const seconds = Math.floor((total / 1000) % 60)
  const minutes = Math.floor((total / 1000 / 60) % 60)
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  return ` ${hours}h ${minutes}m ${seconds}s`
}

const goToProductDetail = (productId: number) => {
  router.push(`/buyer/product/${productId}`)
}
</script>

<template>
  <CartSkeleton v-if="loading" class="bg-white" />
  <section v-else class="bg-white py-8 antialiased md:py-16">
    <div class="mx-auto max-w-screen-xl px-4 2xl:px-0">
      <h2 class="text-xl font-semibold text-gray-900 sm:text-2xl">Shopping Cart</h2>
      <div class="mt-6 sm:mt-8 md:gap-6 lg:flex lg:items-start xl:gap-8">
        <div class="mx-auto w-full lg:max-w-2xl xl:max-w-4xl">
          <div class="space-y-6">
            <div
              v-if="!myCart || !myCart.cart_items || myCart.cart_items.length === 0"
              class="flex items-center justify-center flex-col gap-10 w-full"
            >
              <p class="text-xl font-semibold text-gray-500 w-full text-center">
                No products in cart.
              </p>
              <img src="../../../assets/buyer/empty-cart-svgrepo-com.svg" alt="" class="w-full" />
            </div>
            <div v-else>
              <div
                v-for="cartItem in myCart?.cart_items"
                :key="cartItem.id"
                :class="countdownTimers[cartItem.product.id!] === 'Expired' ? 'bg-gray-300' : ''"
                class="rounded-lg border border-gray-200 bg-white p-4 shadow-md md:p-5 mb-3 relative"
              >
                <div
                  v-if="cartItem.product.quantity - cartItem.quantity < 0"
                  class="absolute inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-10 rounded-lg gap-5"
                >
                  <p class="text-white text-3xl font-bold">Out of Stock</p>
                  <div class="flex items-center gap-4">
                    <button
                      type="button"
                      class="inline-flex items-center text-sm font-medium text-red-600 hover:underline"
                      @click="
                        () => {
                          selectedProductId = cartItem.product_id
                          showDeleteModal = true
                        }
                      "
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="24px"
                        viewBox="0 -960 960 960"
                        width="24px"
                        fill="#EA3323"
                      >
                        <path
                          d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  v-if="countdownTimers[cartItem.product.id!] === 'Expired'"
                  class="absolute inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-10 rounded-lg gap-5"
                >
                  <p class="text-white text-3xl font-bold">Expired</p>
                  <div class="flex items-center gap-4">
                    <button
                      type="button"
                      class="inline-flex items-center text-sm font-medium text-red-600 hover:underline"
                      @click="
                        () => {
                          selectedProductId = cartItem.product_id
                          showDeleteModal = true
                        }
                      "
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="24px"
                        viewBox="0 -960 960 960"
                        width="24px"
                        fill="#EA3323"
                      >
                        <path
                          d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  class="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0 relative"
                >
                  <a
                    href="#"
                    class="shrink-0 md:order-1"
                    @click="goToProductDetail(cartItem.product_id)"
                  >
                    <img
                      class="w-24 h-24 object-cover"
                      :src="cartItem.product.image_url"
                      :alt="cartItem.product.name"
                    />
                  </a>

                  <div class="flex items-center justify-between md:order-3 md:justify-end gap-6">
                    <div class="h-1/3 w-full flex 2xl:gap-3 gap-2 md:gap-3 items-center pl-2">
                      <p
                        class="text-xs md:text-sm 2xl:text-sm text-[#04292A] font-semibold"
                        v-if="cartItem.product.quantity - cartItem.quantity >= 0"
                      >
                        Pickup Window
                      </p>
                      <Timer v-if="cartItem.product.quantity - cartItem.quantity >= 0" />
                      <p
                        v-if="cartItem.product.quantity - cartItem.quantity >= 0"
                        :class="
                          countdownTimers[cartItem.product.id!] === 'Expired'
                            ? 'text-red-500'
                            : 'text-[#FF7629]'
                        "
                        class="md:text-sm 2xl:text-sm text-xs font-semibold"
                      >
                        {{ countdownTimers[cartItem.product.id!] }}
                      </p>
                    </div>

                    <div class="flex items-center">
                      <button
                        type="button"
                        id="decrement-button"
                        data-input-counter-decrement="counter-input"
                        class="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-100"
                        :class="{
                          hidden: cartItem.product.status === 'expired'
                        }"
                        @click="decrementQuantity(cartItem)"
                      >
                        <svg
                          class="h-2.5 w-2.5 text-gray-900"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 18 2"
                        >
                          <path
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M1 1h16"
                          />
                        </svg>
                      </button>

                      <input
                        type="text"
                        id="counter-input"
                        data-input-counter
                        class="w-10 shrink-0 border-0 bg-transparent text-center text-sm font-medium text-gray-900 focus:outline-none focus:ring-0"
                        :value="cartItem.quantity"
                        :class="{
                          hidden: cartItem.product.status === 'expired'
                        }"
                        readonly
                      />

                      <button
                        type="button"
                        id="increment-button"
                        data-input-counter-increment="counter-input"
                        class="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-100"
                        @click="incrementQuantity(cartItem)"
                        :class="{
                          hidden: cartItem.product.status === 'expired'
                        }"
                      >
                        <svg
                          class="h-2.5 w-2.5 text-gray-900"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 18 18"
                        >
                          <path
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M9 1v16M1 9h16"
                          />
                        </svg>
                      </button>
                    </div>

                    <div class="flex items-center gap-4">
                      <button
                        type="button"
                        class="inline-flex items-center text-sm font-medium text-red-600 hover:underline"
                        @click="
                          () => {
                            selectedProductId = cartItem.product_id
                            showDeleteModal = true
                          }
                        "
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          height="24px"
                          viewBox="0 -960 960 960"
                          width="24px"
                          fill="#EA3323"
                        >
                          <path
                            d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div class="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">
                    <a
                      href="#"
                      class="text-base text-gray-900 hover:underline"
                      @click="goToProductDetail(cartItem.product_id)"
                      >{{ cartItem.product.name }}</a
                    >

                    <div class="mt-4 flex items-center justify-between md:mt-2">
                      <div class="flex items-center space-x-1.5">
                        <p class="text-sm font-semibold text-gray-900 md:text-base">
                          &#8377;{{ cartItem.product.reduced_price }}
                        </p>
                        <span class="text-xs font-medium text-gray-500 line-through md:text-sm"
                          >&#8377;{{ cartItem.product.original_price }}</span
                        >
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  class="flex items-center justify-between gap-2 w-full mt-2 flex-col md:flex-row"
                >
                  <p
                    class="text-lg font-bold order-2 md:order-1 w-full md:w-auto text-center md:text-left"
                    :class="{
                      'text-[#FF7629]': cartItem.product.quantity - cartItem.quantity >= 0,
                      'text-red-500': cartItem.product.quantity - cartItem.quantity < 0
                    }"
                  >
                    {{
                      cartItem.product.quantity - cartItem.quantity >= 0
                        ? `${cartItem.product.quantity - cartItem.quantity} left in stock`
                        : 'Out of stock'
                    }}
                  </p>
                  <div
                    class="flex gap-3 order-1 md:order-2 w-full md:w-auto justify-center md:justify-end"
                  >
                    <h1 class="text-md font-bold font-sans">Subtotal:</h1>
                    <span class="font-bold text-md font-sans text-orange-500"
                      >&#8377;{{ Number(cartItem.total_price).toFixed(2) }}</span
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="mx-auto mt-6 max-w-4xl flex-1 space-y-6 lg:mt-0 lg:w-full shadow-md">
          <div class="space-y-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
            <p class="text-xl font-semibold text-gray-900">Order Summary</p>

            <div class="space-y-4">
              <div class="space-y-2">
                <dl class="flex items-center justify-between gap-4">
                  <dt class="text-base font-normal text-gray-500">Original Price</dt>
                  <dd class="text-base font-medium text-gray-900 font-sans">
                    &#8377;{{ originalPrice.toFixed(2) }}
                  </dd>
                </dl>

                <dl class="flex items-center justify-between gap-4">
                  <dt class="text-base font-normal text-gray-500">Savings</dt>
                  <dd class="text-base font-medium text-green-600 font-sans">
                    -&#8377;{{ savings.toFixed(2) }}
                  </dd>
                </dl>

                <dl class="flex items-center justify-between gap-4">
                  <dt class="text-base font-normal text-gray-500">Total Products</dt>
                  <dd class="text-base font-bold text-gray-900 font-sans">{{ totalQuantity }}</dd>
                </dl>
              </div>

              <dl class="flex items-center justify-between gap-4 border-t border-gray-200 pt-2">
                <dt class="text-base font-bold text-gray-900">Total</dt>
                <dd class="text-base font-bold text-gray-900 font-sans">
                  &#8377;{{ totalPrice.toFixed(2) }}
                </dd>
              </dl>
            </div>

            <button
              class="flex w-full items-center justify-center rounded-lg px-5 py-2.5 text-center text-base font-semibold text-white bg-[#FF7629] hover:bg-[#ed7629]"
              :class="{
                'cursor-not-allowed': !myCart || myCart!.cart_items.length === 0
              }"
              :disabled="!myCart || myCart!.cart_items.length === 0"
              @click="toggleOrderConfirmationModal"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
      <div
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        v-if="showDeleteModal"
      >
        <DeleteModal
          :terms="false"
          @closeDeleteModal="closeDeleteModal"
          @confirmDelete="confirmDelete(selectedProductId!)"
        />
      </div>
      <div
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        v-if="showConfirmationModal"
      >
        <ComfirmationModal
          @cancelOrder="toggleOrderConfirmationModal"
          @confirmOrder="confirmOrderHandler"
        />
      </div>
      <div
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        v-if="areProductsExpired"
      >
        <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div class="bg-white p-6 rounded-lg shadow-lg">
            <h2 class="text-lg font-semibold mb-4">
              Please remove expired and out of stock products before proceeding further.
            </h2>
            <div class="mt-4 flex justify-end gap-2">
              <button
                class="px-4 py-2 bg-green-400 hover:bg-gray-500 text-white rounded"
                @click="toggleAreProductsExpired"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="isLoading"
      class="fixed inset-0 flex items-center justify-center z-50 bg-gray-200 bg-opacity-75"
    >
      <MyLoader />
    </div>
  </section>
</template>

<style scoped></style>
