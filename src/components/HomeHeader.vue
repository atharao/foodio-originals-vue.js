<template>
  <header class="header">
    <div class="logo">
      <router-link to="/" class="logo-link">
        <img src="/logo.png" alt="Foodio" />
      </router-link>
    </div>
    <div class="nav">
      <router-link 
        to="/our-stats" 
        class="nav-link" 
        :class="{ 'active-nav-link': isActive('/our-stats') }"
      >
        Our stats
      </router-link>
      <router-link 
        to="/know-us" 
        class="nav-link" 
        :class="{ 'active-nav-link': isActive('/know-us') }"
      >
        Know us
      </router-link>
      <router-link 
        to="/sign-up" 
        class="nav-link btn-signup" 
        :class="{ 'active-nav-link': isActive('/sign-up') }"
      >
        Sign up
      </router-link>
      <router-link 
        to="/sign-in" 
        class="nav-link btn-signup" 
        :class="{ 'active-nav-link': isActive('/sign-in') }"
      >
        Sign in
      </router-link>
    </div>
  </header>
</template>

<script setup>
import { useRoute } from 'vue-router';

const route = useRoute();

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

.logo {
  display: flex;
  align-items: center;
}

.logo img {
  height: 50px;
}

.logo span {
  color: #fff;
  font-size: 1.5em;
  font-weight: bold;
}

.nav {
  display: flex;
  align-items: center;
}

.nav-link {
  color: #fff;
  text-decoration: none;
  margin: 0 15px;
  padding: 10px;
  position: relative;
  overflow: hidden;
  display: inline-block;
}

.nav-link:not(.btn-signup)::before {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: 0;
  left: 50%;
  background-color: hsla(183, 99%, 34%, 1);
  transition: all 0.3s ease;
}

.nav-link:not(.btn-signup):hover::before,
.active-nav-link:not(.btn-signup)::before {
  width: 100%;
  left: 0;
}

.btn-signup::before {
  content: none; 
}

.nav-link.btn-signup {
  background-color: #fff;
  color: hsl(182, 83%, 9%);
  padding: 10px 20px;
  border-radius: 25px;
}

.btn-signup:hover {
  background: hsla(183, 99%, 34%, 1);
  color: white;
}

.btn-signup:active {
  transform: translateY(3px);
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
}
</style>
