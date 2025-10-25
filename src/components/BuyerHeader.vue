<template>
  <header class="header">
    <router-link to="/buyer/home" class="logo">
      <img src="/logo.png" alt="Foodio" />
    </router-link>
    <div class="nav">
      <router-link 
        to="/buyer/home" 
        class="nav-link" 
        :class="{ 'active-nav-link': isActive('/buyer/home') }"
      >
        Home
      </router-link>
      <router-link 
        to="/buyer/discover" 
        class="nav-link" 
        :class="{ 'active-nav-link': isActive('/buyer/discover') }"
      >
        Discover
      </router-link>
      <router-link 
        to="/buyer/cart" 
        class="nav-link" 
        :class="{ 'active-nav-link': isActive('/buyer/cart') }"
      >
        Cart
      </router-link>
      <router-link 
        to="/buyer/orders" 
        class="nav-link" 
        :class="{ 'active-nav-link': isActive('/buyer/orders') }"
      >
        Orders
      </router-link>
      <router-link 
        to="/buyer/favourites" 
        class="nav-link" 
        :class="{ 'active-nav-link': isActive('/buyer/favourites') }"
      >
        Favourites
      </router-link>
      <div class="profile-pic-container" @click.stop="toggleDropdown">
        <img
          :src="user.avatar"
          alt="profile-photo"
          class="profile-photo"
          v-if="user.avatar"
        />
        <img
          src="../assets/seller/profile.jpg"
          alt="profile-photo"
          class="profile-photo"
          v-else
        />
        <downarrowwhite />
        <div v-if="showDropdown" class="dropdown-menu">
          <div class="icons">
            <profile />
            <router-link to="/buyer/profile" class="dropdown-item">View Profile</router-link>
          </div>
          <div class="icons">
            <logouticon />
            <button class="dropdown-item" @click="logout">Logout</button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>


<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import logouticon from '../assets/header/logouticon.svg';
import profile from '../assets/header/profile.svg';
import downarrowwhite from '../assets/header/downarrowwhite.svg';
import { user } from './profile/store/userStore';

const showDropdown = ref(false);
const router = useRouter();
const route = useRoute();

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
};

const closeDropdown = (event) => {
  if (!event.target.closest('.profile-pic-container')) {
    showDropdown.value = false;
  }
};

const logout = () => {
  localStorage.clear();
  router.push('/sign-in');
};

onMounted(() => {
  document.addEventListener('click', closeDropdown);
});

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown);
});

const isActive = (path) => route.path === path;
</script>


<style scoped>
.header {
  background-color: hsl(182, 83%, 9%);
  box-shadow: 0 4px 33px -2px hsla(0, 0%, 8%, 0.38);
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 15px 70px;
}

.logo img {
  height: 50px;
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 52%;
}

.nav-link {
  color: #fff;
  text-decoration: none;
  margin: 0 15px;
  padding: 10px;
  position: relative;
  display: inline-block;
}

.nav-link::before {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: 0;
  left: 50%;
  background-color: hsla(183, 99%, 34%, 1);
  transition: all 0.3s ease;
}

.nav-link:hover::before,
.active-nav-link::before {
  width: 100%;
  left: 0;
}

.profile-pic-container {
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 10px;
}

.profile-photo {
  height: 53px;
  width: 53px;
  border-radius: 50%;
  object-fit: cover;
}

.dropdown-icon {
  margin-left: 8px;
  width: 20px;
  height: 20px;
  color: white;
}

.dropdown-menu {
  position: absolute;
  top: 120%;
  right: -45%;
  background: white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
  z-index: 2000;
}

.dropdown-item {
  padding: 10px 20px;
  cursor: pointer;
  text-align: left;
  width: 100%;
  display: block;
  white-space: nowrap;
  text-decoration: none;
  color: black;
}

.icons {
  display: flex;
  align-items: center;
  padding: 0px 10px;
}

.icons:hover {
  background-color: #f5f5f5;
}

@media (max-width: 575px) {
  .header {
    flex-direction: column;
    text-align: center;
    width: 100%;
    padding: 10px 20px;
  }

  .logo {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 10px;
  }

  .logo img {
    height: 30px;
  }

  .nav {
    margin-top: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  .nav-link {
    margin: 10px 0;
    padding: 0px;
    font-size: 12px;
  }

  .nav-link.btn-signup {
    padding: 5px 20px;
  }

  .profile-photo {
    height: 35px;
    width: 35px;
  }

  .dropdown-menu {
    position: absolute;
    top: 120%;
    right: -30%;
  }

  .icons {
    font-size: small;
    padding: 0px 10px;
  }
}
</style>

