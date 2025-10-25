<template>
  <header class="header">
    <div class="search-area">
      <img src="../assets/seller/hamburger.png" alt="hamburger" class="hamburger" />
    </div>
    <div class="logo-and-notifications">
      <img src="../assets/seller/Bellicon.png" alt="Notifications" class="notification-icon" />
      <span class="brand-name capitalize">{{ user.name }}</span>
      <div class="profile-pic-container" @click.stop="toggleDropdown">
        <img :src="user.avatar" alt="profile-photo" class="profile-photo" v-if="user.avatar" />
        <img src="../assets/seller/profile.jpg" alt="profile-photo" class="profile-photo" v-else />
        <downarrowblack />
        <div v-if="showDropdown" class="dropdown-menu">
          <div class="icons">
            <profile />
            <router-link to="/seller/profile" class="dropdown-item">View Profile</router-link>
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
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import logouticon from '../assets/header/logouticon.svg'
import profile from '../assets/header/profile.svg'
import downarrowblack from '../assets/header/downarrowblack.svg'
import { user } from './profile/store/userStore'

const showDropdown = ref(false)
const router = useRouter()

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value
}

const closeDropdown = (event) => {
  if (!event.target.closest('.profile-pic-container')) {
    showDropdown.value = false
  }
}

const logout = () => {
  localStorage.clear()
  router.push('/sign-in')
}

onMounted(() => {
  document.addEventListener('click', closeDropdown)
})

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown)
})
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px 15px 20px;
  background: white;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.search-area {
  width: 60%;
  padding: 0% 5%;
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  padding: 10px 16px;
  border: 1px solid hsla(0, 0%, 91%, 1);
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.logo-and-notifications {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  text-align: center;
  width: 30%;
}

.notification-icon {
  width: 24px;
}

.hamburger {
  height: 24px;
  width: 24px;
  display: none;
}

.branding {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.menu {
  width: 7px;
  height: 25px;
}
.brand-name {
  font-weight: bold;
  font-size: 18px;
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

.dropdown-menu {
  position: absolute;
  top: 120%;
  right: -45%;
  background: white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
  z-index: 1000;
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

.dropdown-icon {
  margin-left: 8px;
  width: 20px;
  height: 20px;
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
  .search-input {
    padding: 5px 7px;
  }

  .profile-photo {
    height: 33px;
    width: 33px;
    border-radius: 50%;
    object-fit: cover;
  }

  .notification-icon {
    width: 15px;
    height: 15px;
  }

  .menu {
    width: 5px;
    height: 17px;
  }

  .brand-name {
    font-size: 12px;
  }

  .hamburger {
    height: 24px;
    width: 22px;
    display: block;
  }

  .search-area {
    width: 50%;
    padding: 0% 1%;
    display: flex;
    align-items: center;
    gap: 8%;
  }

  .logo-and-notifications {
    width: 45%;
  }
}
</style>
