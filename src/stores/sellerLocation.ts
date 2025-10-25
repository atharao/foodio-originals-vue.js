import { defineStore } from 'pinia'

export const useLocationStore = defineStore('location', {
  state: () => ({
    lat: 0,
    lng: 0,
    address: null as string | null
  }),
  actions: {
    setLocation(lat: number, lng: number, address: string | null) {
      this.lat = lat
      this.lng = lng
      this.address = address
    },
    clearLocation() {
      this.lat = 0
      this.lng = 0
      this.address = null
    }
  },
  getters: {
    getAddress: (state) => state.address
  }
})
