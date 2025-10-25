<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const showFooter = computed(() => !route.path.includes('buyer') && !route.path.includes('seller'))
</script>
<template>
  <div v-if="showFooter" class="footer">
    <div class="container">
      <div class="logo">
        <router-link to="/" class="logo-link">
          <img src="../assets/homepage/Logo.png" alt="" />
        </router-link>
      </div>
      <div class="essentials">
        <div class="address">1234, Building Lorem, Floor 123, Canal Road, Dehradun</div>
        <div class="phone">
          <a href="#">+91 0987654321</a>
        </div>
        <div class="email">
          <a href="#">contact@foodio.com</a>
        </div>
      </div>
      <div class="sitemap">
        <div class="quick-links">
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Terms and Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Partners</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
          <ul>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">LinkedIn</a></li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </div>
        <div class="copyright">© 2024 Foodio media. All rights reserved.</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.footer {
  width: 100%;
  padding: 5rem;
  background-color: #04292a;
  color: #fff;
}
.container {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
}
.logo img {
  width: 8rem;
}
.essentials {
  max-width: 40%;
}
.address {
  font-size: 26px;
  line-height: 36px;
  font-weight: 510;
}

.phone a {
  height: 12px;
  width: 125px;
  gap: 1px;
}
.email a {
  height: 10px;
  width: 142px;
  gap: 1px;
}
.sitemap {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
.quick-links {
  display: flex;
  justify-content: center;
  gap: 4rem;
  font-size: 12px;
  font-weight: 510;
  line-height: 20px;
}
.copyright {
  font-size: 9px;
}

@media (max-width: 868px) {
  .footer {
    padding: 5rem 1rem;
  }
}
@media (max-width: 500px) {
  .footer {
    padding: 2rem;
  }
  .container {
    flex-direction: column;
    gap: 2rem;
  }
  .essentials {
    max-width: 100%;
    text-align: center;
  }
  .logo img {
    width: 4rem;
  }
  .quick-links {
    justify-content: space-between;
  }
  .sitemap {
    width: 100%;
    padding: 0 1rem;
  }
  .copyright {
    text-align: center;
  }
}

.footer2 {
  background-color: #fff;
  padding: 20px;
  text-align: center;
  border-top: 1px solid gray;
}
.footer-links {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(4, 1fr);
}
#image {
  display: flex;
  justify-content: center;
  align-items: center;
}
#image img {
  height: 7rem;
}
.footer-section {
  margin: 10px;
}
.footer-section h3 {
  margin-bottom: 10px;
  font-size: 1.2em;
  font-weight: 600;
}
.footer-section ul {
  list-style-type: none;
  padding: 0;
}
.footer-section li {
  margin-bottom: 8px;
}
.footer-section a {
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
.footer-bottom {
  margin-top: 20px;
  font-size: 0.9em;
}
@media (max-width: 600px) {
  .footer-links {
    grid-template-columns: repeat(1, 1fr);
  }
  #image {
    padding-top: 1.5rem;
  }
}
</style>
