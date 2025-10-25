<template>
  <div class="map-container" ref="mapContainer" style="height: 500px;">
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getStoreLocations } from '@/services/buyer/storeService';
import { getUserProfile } from '@/services/profile';
import { useToast } from 'vue-toastification';

const mapContainer = ref(null);
const map = ref(null);
const buyerLocation = ref([30.9342, 78.0736]);
const zoom = ref(11);
const radius = 15000;
const stores = ref([]);
const toast = useToast();

const fetchStoreLocations = async () => {
  try {
    stores.value = await getStoreLocations();
    addMarkers();
  } catch (error) {
    toast.error('Error fetching store locations.');
  }
};

const addMarkers = () => {
  const buyerMarker = L.marker(buyerLocation.value, {
    icon: L.icon({
      iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
      iconSize: [26, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -44]
    })
  }).addTo(map.value).bindPopup('Your location', {
    closeOnClick: false,
    closeOnEscapeKey: false
  }).openPopup();

  buyerMarker.on('click', () => {
    buyerMarker.openPopup();
  });

  map.value.on('zoomend', () => {
    if (buyerMarker.isPopupOpen()) {
      buyerMarker.setLatLng(buyerLocation.value);
      buyerMarker.openPopup();
    }
  });

  stores.value.forEach(store => {
    const distance = L.latLng(buyerLocation.value).distanceTo([store.user_details.latitude, store.user_details.longitude]);
    if (distance <= radius) {
      const storeName = store.user_details.business_name || 'Address not found';
      const storeMarker = L.marker([store.user_details.latitude, store.user_details.longitude], {
        icon: L.icon({
          iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
          iconSize: [26, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -44]
        })
      }).addTo(map.value).bindPopup(`
        <b>${storeName}</b><br>${(distance / 1000).toFixed(2)} km away<br>
        <a href="store-products/${store.user_details.user_id}/${storeName}" onclick="event.stopPropagation()">Visit Store</a>
      `);

      storeMarker.on('click', () => {
        storeMarker.openPopup();
      });

      map.value.on('zoomend', () => {
        if (storeMarker.isPopupOpen()) {
          storeMarker.setLatLng([store.user_details.latitude, store.user_details.longitude]);
          storeMarker.openPopup();
        }
      });
    }
  });
};

onMounted(async () => {
  try {
    const profileData = await getUserProfile();
    buyerLocation.value = [parseFloat(profileData.user_details.latitude), parseFloat(profileData.user_details.longitude)];
    map.value = L.map(mapContainer.value).setView(buyerLocation.value, zoom.value);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map.value);

    L.circle(buyerLocation.value, {
      color: 'red',
      fillColor: '#f03',
      fillOpacity: 0.2,
      radius: radius
    }).addTo(map.value);

    fetchStoreLocations();
  } catch (error) {
    toast.error('Error fetching user profile.');
  }
});
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
}
</style>
