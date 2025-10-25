<template>
  <div class="know-us-container">
    <section class="know-us">
      <div class="written">
        <h1>KNOW US</h1>
        <p class="subheading">ABOUT US, OUR IMAGERY, AND WHAT WE’RE DOING TO FIGHT FOOD WASTE</p>
      </div>
      <div class="story">
        <div class="images">
          <div class="story-image">
            <img src="../../assets/knowus/1.png" alt="Volunteer 1" />
          </div>
          <div class="story-image">
            <img src="../../assets/knowus/3.png" alt="Volunteer 2" />
          </div>
        </div>
        <div class="written-1">
          <h2>OUR STORY</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras posuere magna lacus, sed vulputate nisi molestie imperdiet. Aliquam sollicitudin dui eget diam pharetra, eu cursus urna facilisis. Ut sapien velit, sodales ac tincidunt at, scelerisque quis magna. Maecenas nec eros quis risus dictum tempus in elit. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
        </div>
      </div>
    </section>

    <section class="our-people">
      <div class="written">
        <h1>OUR PEOPLE</h1>
        <p class="subheading">FIND THE PEOPLE WHO RUN THE SHIP</p>
      </div>
      <div class="people-card">
        <div class="person">
          <div class="image">
            <img src="../../assets/knowus/2.png" alt="LOREM IPSUM, HEAD OF SALES" class="person-image">
          </div>
          <div class="person-info">
            <h2>LOREM IPSUM, HEAD OF SALES</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras posuere magna lacus, sed vulputate nisi molestie imperdiet. Aliquam sollicitudin dui eget diam pharetra, eu cursus urna facilisis. Ut sapien velit, sodales ac tincidunt at, scelerisque quis magna. Maecenas nec eros quis risus dictum tempus in elit. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
            <p class="colored">Email: loremipsum@foodio.co</p>
            <p class="colored">House Name, Street Name, Apartment No, PO Box, State, Country</p>
          </div>
        </div>
        <div class="person">
          <div class="image">
            <img src="../../assets/knowus/2.png" alt="LOREM IPSUM, HEAD OF SALES" class="person-image">
          </div>
          <div class="person-info">
            <h2>LOREM IPSUM, HEAD OF SALES</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras posuere magna lacus, sed vulputate nisi molestie imperdiet. Aliquam sollicitudin dui eget diam pharetra, eu cursus urna facilisis. Ut sapien velit, sodales ac tincidunt at, scelerisque quis magna. Maecenas nec eros quis risus dictum tempus in elit. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
            <p class="colored">Email: loremipsum@foodio.co</p>
            <p class="colored">House Name, Street Name, Apartment No, PO Box, State, Country</p>
          </div>
        </div>
        <div class="person">
          <div class="image">
            <img src="../../assets/knowus/2.png" alt="LOREM IPSUM, HEAD OF SALES" class="person-image">
          </div>
          <div class="person-info">
            <h2>LOREM IPSUM, HEAD OF SALES</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras posuere magna lacus, sed vulputate nisi molestie imperdiet. Aliquam sollicitudin dui eget diam pharetra, eu cursus urna facilisis. Ut sapien velit, sodales ac tincidunt at, scelerisque quis magna. Maecenas nec eros quis risus dictum tempus in elit. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
            <p class="colored">Email: loremipsum@foodio.co</p>
            <p class="colored">House Name, Street Name, Apartment No, PO Box, State, Country</p>
          </div>
        </div>
      </div>
    </section>
    <section class="talking-about-us">
      <div class="written">
        <h1>THEY'RE TALKING ABOUT US</h1>
      </div>
      <div class="cards-container">
        <div class="card">
          <img src="../../assets/knowus/4.png" alt="News Article" class="article-image">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <a href="#" class="read-more">Read more</a>
        </div>
        <div class="card">
          <img src="../../assets/knowus/4.png" alt="News Article" class="article-image">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <a href="#" class="read-more">Read more</a>
        </div>
        <div class="card">
          <img src="../../assets/knowus/4.png" alt="News Article" class="article-image">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <a href="#" class="read-more">Read more</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.know-us-container {
  width: 100%;
  margin: 0 auto;
  padding: 60px 80px;
  background: #fff;
  max-width: 100vw;
  display: flex;
  flex-direction: column;
  gap: 100px;
}

.know-us{
  display: flex;
  flex-direction: column;
  gap: 100px;
}

.written{
  max-width: 900px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
}

h1 {
  font-size: 85px;
  font-weight: 860;
  color: hsla(183, 98%, 22%, 1);
}

.subheading {
  font-size: 48px;
  font-weight: 510px;
  color: hsla(183, 98%, 22%, 1);
}

.story{
  display: flex;
  justify-content: space-between;
  gap: 10%;
}

.images {
  display: flex;
  width: 50%;
  gap: 10px;
}

.story-image img{
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.our-people{
  display: flex;
  flex-direction: column;
  gap: 100px;
}

.written-1{
  width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 30px;
}

h2 {
  font-size: 40px;
  color: hsla(183, 98%, 22%, 1);
  font-weight: 700;
  line-height: 1;
}

.people-card{
  display:flex;
  flex-direction: column;
  gap: 70px;
}

.person {
  display: flex;
  align-items: start;
  justify-content: space-between;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  gap: 52px;
  padding: 65px 48px;
}

.person-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.person-info {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.colored {
  color:hsla(183, 98%, 22%, 1);
}

h3{
  font-size: 40px;
  font-weight: 700;
  line-height: 47.73px;
}

p {
  font-size: 20px;
  font-weight: 510;
  text-align: left;
  color: hsla(182, 83%, 9%, 1);
}

.text {
  max-width: 600px;
  margin: 0 auto;
}



.talking-about-us {
  display: flex;
  flex-direction: column;
  gap: 100px;
}

.cards-container {
  display: flex;
  gap: 50px;
}

.card {
  background: white;
  border: 1px solid hsla(0, 0%, 94%, 1);
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  padding: 50px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.article-image {
  width: 100%;
  height: auto;
}

.card p {
  font-size: 16px;
  font-size: 24px;
  font-weight: 700;
  line-height: 28.64px;
  text-align: left;

}

.read-more {
  color: hsla(22, 100%, 58%, 1);
  font-size: 24px;
  font-weight: 510;
  line-height: 28.64px;
}

@media (max-width: 575px) {
  h1{
    font-size: 55px;
    text-align: center;
    line-height: 1.3;
  }

  h2{
    font-size: 35px;
  }

  .know-us-container {
  margin: 0 auto;
  padding: 40px 50px;
  text-align: center;
  gap: 50px;
}

.subheading {
  font-size: 30px;
  text-align: center;
}

.know-us{
  gap: 50px;
}

.story{
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 50px;
}

.images {
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: center;
}

.person {
  flex-direction: column;
  padding: 45px 35px;
  gap: 50px;
}

p{
  text-align: center;
}

.cards-container {
  flex-direction: column;
  gap: 50px;
}

.card {
  padding: 35px;
}

.card p{
  text-align: center;
}

.talking-about-us {
  gap: 50px;
}

.our-people{
  gap: 50px;
}

.images, .written-1{
  width: 100%;
}

.images{
  gap: 30px;
}

}
</style>

