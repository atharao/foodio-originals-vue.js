<script setup lang="ts">
import router from '@/router'
import { onMounted, ref } from 'vue'
import api from '@/services/axiosInstance'

interface totalData {
  total_users: number
  total_businesses: number
  total_orders: number
}
const count = ref<totalData>({
  total_users: 0,
  total_businesses: 0,
  total_orders: 0
})
const getCount = async () => {
  try {
    const response = await api.get('/home/count')

      count.value!.total_users = response.data.total_users
      count.value!.total_businesses = response.data.total_businesses
      count.value!.total_orders = response.data.total_orders
      
    }
    catch(error){
      console.error("Failed to fetch data count", error);
    }   
  }
  function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
  onMounted(()=> {
    getCount() 
    scrollToTop()
  })

const goToSignUp = (role: string) => {
  router.push({ path: 'sign-up', query: { role: role } })
}
</script>
<template>
  <div class="wrapper">
    <div class="background-image">
      <div class="content">
        <div class="heading">
          <p class="first">LET'S START</p>
          <p class="second">SAVING</p>
          <p class="second">FOOD</p>
        </div>
        <div class="buttons">
          <button @click="goToSignUp('seller')">For Businesses</button>
          <button @click="goToSignUp('buyer')">For Customers</button>
        </div>
      </div>
    </div>

    <div class="main-container">
      <div class="content1">
        <div class="written">
          <div class="headers">
            <p class="first">40% FOOD IS GOING IN THE BIN</p>
            <p class="second">AND WE WANT TO CHANGE THAT</p>
          </div>
          <div class="paragraph">
            <p>
              In India, 40% of the food is wasted which is equivalent to Rs 92,000 crores a year.
              The average person in India wastes 137 grams of food every single day. That's 0.96 kg
              per week or 50 kg per year.
            </p>
            <p class="text-gray-500 text-sm">Source: statindia.com</p>
          </div>
        </div>
        <div class="graphic">
          <img src="../../assets/homepage/Graphic.png" alt="graphic image" />
        </div>
      </div>
      <div class="content2">
        <div class="graphic">
          <img src="../../assets/homepage/Image1.png" alt="business image" />
        </div>
        <div class="written">
          <div class="headers">
            <p class="first">DO YOU HAVE A BUSINESS WITH A FOOD SURPLUS?</p>
            <p class="second">BE PART OF THE SOLUTION</p>
          </div>
          <div class="paragraph">
            <p>
              Foodio can help you cut food waste - all while finding new customers and winning back
              sunk costs.
            </p>
            <button @click="goToSignUp('seller')">Sign up your store</button>
          </div>
        </div>
      </div>
      <div class="banner">
        <img src="../../assets/homepage/Banner.png" alt="banner" />
      </div>
      <div class="stats">
        <div class="first flex flex-col">
          <img src="../../assets/homepage/1.png" alt="hands" />
          <h2>{{ count.total_users }}</h2>
          <p>People discovering and saving delicious food</p>
        </div>
        <div class="first flex flex-col">
          <img src="../../assets/homepage/2.png" alt="business" />
          <h2>{{ count.total_businesses }}</h2>
          <p>Businesses reducing their food waste</p>
        </div>
        <div class="first flex flex-col">
          <img src="../../assets/homepage/3.png" alt="bag" />
          <h2>{{ count.total_orders }}</h2>
          <p>Surprise bags saved and counting</p>
        </div>
      </div>
      <div class="content3">
        <div class="graphic">
          <img src="../../assets/homepage/Image2.png" alt="public" />
        </div>
        <div class="written">
          <div class="headers">
            <p class="first">IT'S A MOVEMENT</p>
            <p class="second">OUR WORK DOESN'T END HERE WITH STORES AND RESTAURANTS</p>
          </div>
          <div class="paragraph">
            <p>
              We're teaming up with schools, businesses and public affairs to shake up the food
              system, and think differently about throwing away food
            </p>
            <button>Find out more</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  width: 100%;
}
.background-image {
  background-image: url('../../assets/homepage/Background.png');
  background-color: whitesmoke;
  height: 60vh;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  position: relative;
}
.content {
  position: absolute;
  right: 15%;
  margin-top: 3rem;
}
.heading {
  font-weight: 700;
  font-size: 4rem;
  line-height: 5rem;
  color: #01696e;
}
.buttons {
  display: flex;
  gap: 2rem;
  margin-top: 3rem;
}
.buttons button {
  border: 1px solid black;
  border-radius: 15px;
  padding: 0 0.5rem;
}
button:hover {
  color: #ff7629;
  border-color: #ff7629;
  background-color: #fff;
}
.main-container {
  width: 90%;
  margin: auto;
}

.content1,
.content2,
.content3 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4rem;
  margin: 3rem 0;
}

.headers {
  width: 100%;
  color: #01696e;
}
.headers .first {
  font-weight: 860;
  font-size: 35px;
  line-height: 47.73px;
}
.header .second {
  font-weight: 510;
  font-size: 27px;
  line-height: 38.19px;
}

.graphic img {
  height: auto;
  width: auto;
}
.paragraph button {
  border: 1px solid black;
  border-radius: 10px;
  padding: 0 10px;
  cursor: pointer;
  margin-top: 2rem;
}
.banner {
  margin: 2rem 0;
  display: flex;
  justify-content: center;
}
.stats {
  width: 70%;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5rem;
  text-align: center;
}
.stats .first img {
  margin-bottom: -6rem;
}
.stats .first h2 {
  font-weight: 860;
  color: #01696e;
  font-size: 3rem;
}
.stats .first p {
  font-size: 18px;
  font-weight: 374;
  line-height: 28.64px;
  padding: 0 2rem;
}
@media (max-width: 1200px) {
  .stats {
    gap: 2rem;
  }
  .stats .first p {
    padding: 0;
  }
}
@media (max-width: 768px) {
  .background-image {
    height: 40vh;
    min-height: 20rem;
    background-position: top;
  }
  .content {
    margin-top: 2rem;
    right: 4rem;
  }
  .heading {
    font-size: 2.5rem;
    line-height: 3rem;
  }
  .buttons {
    gap: 1rem;
    margin-top: 1rem;
  }
  .buttons button {
    padding: 0.5rem;
  }
  .main-container {
    width: 95%;
    margin: auto;
  }
  .content1,
  .content2,
  .content3 {
    gap: 3rem;
    margin: 3.5rem 0;
  }
  .headers .first {
    font-size: 1.5rem;
    line-height: 2rem;
  }
  .headers .second {
    line-height: 1.5rem;
  }
  .paragraph button {
    padding: 0.3rem 0.5rem;
    margin-top: 1rem;
  }
  .stats {
    width: 90%;
  }
}
@media (max-width: 480px) {
  .content {
    margin-top: 3rem;
    right: 1rem;
  }
  .heading {
    font-size: 2.4rem;
    line-height: 2.7rem;
  }
  .buttons {
    flex-direction: column;
    gap: 0.5rem;
    margin-top: 1rem;
    width: 60%;
  }
  .buttons button {
    padding: 0.2rem 0;
  }
  .main-container {
    width: 90%;
    margin: auto;
  }
  .content1,
  .content2,
  .content3 {
    flex-direction: column;
    gap: 1.5rem;
  }
  .content2 {
    flex-direction: column-reverse;
  }
  .banner {
    width: 100%;
  }
  .stats {
    width: 90%;
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .stats .first {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 12rem;
    margin: auto;
  }
}
</style>