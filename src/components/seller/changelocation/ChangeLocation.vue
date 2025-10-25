<template>
  <div class="w-full h-[60vh] md:h-[70vh] relative border-[1px] rounded-md mt-8 shadow-lg p-[3.5px]">
    <div class="h-full w-full bg-white">
      <div class="h-[10%] flex items-center text-2xl font-medium pl-4 md: 2xl:pb-10">
        <h1 class="font-bold text-xl ">Change Location</h1>
      </div>
      <div class="pl-4">
        <div class="text-[#FF7629] text-sm font-light">
          <p class="font-thin">
            <span class="text-black font-medium">Current Address: </span>{{ currentAddress }}
          </p>
        </div>
        <div class="text-[#FF7629] text-sm font-light pb-4">
          <p class="font-thin">
            <span class="text-black font-medium">New Address: </span>{{ newAddress }}
          </p>
           <span v-if="props.errors.address" class="text-red-500 text-xs">*{{
              props.errors.address }}</span>
        </div>
       
      </div>
      <div ref="mapContainer" class="h-[70%] w-full"></div>
   
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import L from 'leaflet'
import { useToast } from 'vue-toastification'
import { useLocationStore } from '../../../stores/sellerLocation'
import type { User } from '../../../types/UserInterface'
const props = defineProps<{
  errors: Record<string, string>
}>()
const user = defineModel<User>('editUser')
const store = useLocationStore()
const toast= useToast()
import { reverseGeocode } from '../../../services/seller/changeLocation'
const lat = ref(0)
const lng = ref(0)
const map = ref()
const mapContainer = ref<HTMLElement | null>(null)
let markerCurrent: L.Marker | null = null
let markerNew: L.Marker | null = null
const currentAddress = ref<string | null>(null)
const newAddress = ref<string | null>(null)

function fetchInitialLocation() {
  if (user.value!.latitude && user.value!.longitude && user.value!.address) {
    return {
      lat: user.value!.latitude,
      lng: user.value!.longitude,
      address: user.value!.address
    }
  } else {
    return {
      lat: 29.9341531,
      lng: 78.0736307,
      address: 'Shivalik Nagar, Haridwar - 249403, Uttarakhand, India'
    }
  }
}
onMounted(async () => {
  try {
    const initialLocation = fetchInitialLocation()
   
    lat.value = Number(initialLocation.lat)
    lng.value = Number(initialLocation.lng)
  
    currentAddress.value = initialLocation.address
    newAddress.value = initialLocation.address
    
    user.value!.latitude= initialLocation.lat.toString()
    user.value!.longitude= initialLocation.lng.toString()
    user.value!.address= initialLocation.address
    
    if (mapContainer.value) {
      map.value = L.map(mapContainer.value).setView([lat.value, lng.value], 13)
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: ''
      }).addTo(map.value)
      markerCurrent = L.marker([lat.value, lng.value], {
        icon: L.icon({
          iconUrl:
            'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
          iconSize: [26, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -44]
        })
      })
        .addTo(map.value!)
        .bindPopup('You are here', {
          closeOnClick: false,
          closeOnEscapeKey: false
        })
        .openPopup()
      markerNew = L.marker([lat.value, lng.value], {
        draggable: true,
        icon: L.icon({
          iconUrl:
            'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
          iconSize: [26, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -44]
        })
      }).addTo(map.value!)
      markerNew.on('dragend', async (event: any) => {

        user.value!.latitude = event.target.getLatLng().lat
        user.value!.longitude = event.target.getLatLng().lng
        user.value!.address = await reverseGeocode(
          Number(user.value!.latitude),
          Number(user.value!.longitude)
        )
        lat.value = event.target.getLatLng().lat
        lng.value = event.target.getLatLng().lng
        newAddress.value = await reverseGeocode(lat.value, lng.value)
        store.setLocation(lat.value, lng.value, newAddress.value)
      })
      if (navigator.geolocation) {
        navigator.geolocation.watchPosition(
          (position) => {
            const newLat = position.coords.latitude
            const newLng = position.coords.longitude
            if (map.value) {
              map.value.setView([newLat, newLng], 13)
              if (markerCurrent) {
                markerCurrent.setLatLng([newLat, newLng])
              }
              if (markerNew) {
                markerNew.setLatLng([newLat, newLng])
              }
            }
          },
          (error) => {
            console.error('Error getting current location:', error)
          }
        )
      }
    }
  } catch (error) {
    console.error('Error setting up map:', error)
    toast.error('Error in setting up map.')
  }
})
</script>
<style scoped></style>
