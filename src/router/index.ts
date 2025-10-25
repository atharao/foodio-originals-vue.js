import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/home/HomePage.vue'
import KnowUs from '../views/home/KnowUs.vue'
import Signup from '../views/home/SignUp.vue'
import Signin from '../views/home/SignIn.vue'
import OurStats from '../views/home/OurStats.vue'
import Profile from '../components/profile/ProfilePage.vue'
import EditProfile from '../components/profile/EditProfile.vue'
import SellerDashboard from '../views/seller/dashboard/Dashboard.vue'
import CategoryList from '../views/seller/category/CategoryList.vue'
import AddProducts from '../views/seller/addproducts/AddProducts.vue'
import EditMeal from '@/views/seller/addproducts/EditMeal.vue'
import BuyerDashboardHome from '../views/buyer/dashboard/BuyerHome.vue'
import BuyerDashboardConfirmation from '../views/buyer/dashboard/BuyerConfirmation.vue'
import BuyerDashboardProduct from '../views/buyer/dashboard/BuyerProduct.vue'
import MyShop from '@/components/seller/myshop/MyShop.vue'
import GenerateQR from '../components/seller/generateqr/GenerateQR.vue'
import Changelocation from '../components/seller/changelocation/ChangeLocation.vue'
import ConfirmUser from '../views/home/ConfirmUser.vue'
import BuyerDashboardDiscover from '../views/buyer/dashboard/BuyerDiscover.vue'
import BuyerDashboardFavourite from '../views/buyer/dashboard/BuyerFavourite.vue'
import BuyerDashboardCart from '../views/buyer/dashboard/BuyerCart.vue'
import BuyerDashboard from '../views/buyer/BuyerDashboard.vue'
import HomeDashboard from '../views/home/HomeDashboard.vue'
import SellerDashboard1 from '../views/seller/SellerDashboard.vue'
import Error404 from '../views/ErrorPage.vue'
import BuyerDashboardOrders from '../views/buyer/dashboard/BuyerOrders.vue'
import RecentSalesShop from '../components/seller/recentsales/RecentSalesShop.vue'
import NewOrderTable from '@/views/seller/dashboard/NewOrderTable.vue'
import Unclaimed from '@/views/seller/dashboard/UnclaimedProductsTable.vue'
import BuyerStoreProducts from '../views/buyer/dashboard/BuyerStoreProducts.vue'
import BuyerAllProducts from '../views/buyer/dashboard/BuyerAllProducts.vue'
import BuyerCategoryProducts from '../views/buyer/dashboard/BuyerCategoryProducts.vue'
import BuyerNearProducts from '../views/buyer/dashboard/BuyerNearProducts.vue'
import BuyerOrderProduct from '../views/buyer/dashboard/BuyerOrderProduct.vue'

import { isProfileComplete, user } from '../components/profile/store/userStore'
import { useToast } from 'vue-toastification'
const BUYER_ROLE = 'buyer'
const SELLER_ROLE = 'seller'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: HomeDashboard,
      redirect: '/homepage',
      children: [
        { path: 'homepage', component: HomePage },
        { path: 'our-stats', component: OurStats },
        { path: 'know-us', component: KnowUs },
        { path: 'sign-up', component: Signup },
        { path: 'sign-in', component: Signin },
        { path: 'confirm-user', component: ConfirmUser }
      ]
    },
    {
      path: '/buyer',
      component: BuyerDashboard,
      redirect: '/buyer/home',
      meta: { requiresAuth: true, role: 'buyer' },
      children: [
        { path: 'discover', component: BuyerDashboardDiscover, meta: { showSearchBar: true } },
        { path: 'cart', component: BuyerDashboardCart },
        { path: 'favourites', component: BuyerDashboardFavourite },
        { path: 'home', component: BuyerDashboardHome, meta: { showSearchBar: true } },
        { path: 'confirmation', component: BuyerDashboardConfirmation },
        { path: 'product/:id', component: BuyerDashboardProduct, props: true },
        { path: 'profile', component: Profile },
        { path: 'profile/edit', component: EditProfile },
        { path: 'change-location', component: Changelocation },
        { path: 'orders', component: BuyerDashboardOrders },
        { path: 'orders/:id', component: BuyerOrderProduct },
        {
          path: 'store-products/:id/:name',
          component: BuyerStoreProducts,
          props: true,
          meta: { showSearchBar: true }
        },
        {
          path: 'category/:id/:name',
          component: BuyerCategoryProducts,
          props: true,
          meta: { showSearchBar: true }
        },
        { path: 'all-products', component: BuyerAllProducts, meta: { showSearchBar: true } },
        { path: 'near-products', component: BuyerNearProducts, meta: { showSearchBar: true } }
      ]
    },
    {
      path: '/seller',
      component: SellerDashboard1,
      redirect: '/seller/dashboard',
      meta: { requiresAuth: true, role: 'seller' },
      children: [
        { path: 'dashboard', component: SellerDashboard },
        { path: 'generate-qr', component: GenerateQR },
        { path: 'add-products', component: AddProducts },
        { path: 'category', component: CategoryList },
        { path: 'change-location', component: Changelocation },
        { path: 'edit-meal/:productId', name: 'edit-meal', component: EditMeal },
        { path: 'my-shop', component: MyShop },
        { path: 'recent-sales', component: RecentSalesShop },
        { path: 'new-orders', component: NewOrderTable },
        { path: 'unclaimed-products', component: Unclaimed },
        { path: 'profile', component: Profile },
        { path: 'profile/edit', component: EditProfile }
      ]
    },
    { path: '/:pathMatch(.*)*', component: Error404 }
  ]
})

router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  const userRole = localStorage.getItem('userRole')
  const toast = useToast()
  const homeRoutes = [
    '/homepage',
    '/our-stats',
    '/know-us',
    '/sign-up',
    '/sign-in',
    '/confirm-user'
  ]

  if (homeRoutes.includes(to.path)) {
    if (userRole === SELLER_ROLE) {
      next('/seller/dashboard')
    } else if (userRole === BUYER_ROLE) {
      next('/buyer/home')
    } else {
      localStorage.removeItem('userRole')
      localStorage.removeItem('user')
      next()
    }
  } else if (to.matched.length === 0) {
    next()
  } else if (requiresAuth && !userRole) {
    next('/sign-in')
    localStorage.removeItem('userRole')
    localStorage.removeItem('user')
  } else if (to.meta.role && to.meta.role !== userRole) {
    if (userRole === SELLER_ROLE) {
      next('/seller/dashboard')
    } else if (userRole === BUYER_ROLE) {
      next('/buyer/home')
    } else {
      next('/sign-in')
      localStorage.removeItem('userRole')
      localStorage.removeItem('user')
    }
  } else {
    if (userRole === SELLER_ROLE) {
      if (!isProfileComplete.value) {
        if (to.path !== '/seller/profile' && to.path !== '/seller/profile/edit') {
          toast.clear()
          toast.info('Please update your profile first')
          return next('/seller/profile/edit')
        }
      }
    } else if (userRole === BUYER_ROLE) {
      if (!user.address) {
        if (to.path !== '/buyer/profile' && to.path !== '/buyer/profile/edit') {
          toast.clear()
          toast.info('Please update your profile first')
          return next('/buyer/profile/edit')
        }
      }
    }
    next()
  }
})

export default router
