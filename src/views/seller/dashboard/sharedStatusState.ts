import { reactive } from 'vue'

export const globalState = reactive({
  trackOfOrders: 0
})

export const incrementTrackOfOrders = () => {
  globalState.trackOfOrders++
}
