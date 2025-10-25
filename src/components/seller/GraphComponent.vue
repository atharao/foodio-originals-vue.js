<script setup>
import { onMounted, ref, watch } from 'vue'
import { BarChart } from 'vue-chart-3'
import 'chart.js/auto'
import { fetchSalesData } from '../../services/seller/graph'
import { globalState } from '../../views/seller/dashboard/sharedStatusState'

watch(
  () => globalState.trackOfOrders,
  (newValue, oldValue) => {
    if (newValue !== oldValue) {
      const year = getYear()
      fetchAndUpdateData(year)
    }
  }
)

const selectedYear = ref('This Year')
const yearOptions = ['This Year', 'Last Year']

const chartData = ref({
  labels: [],
  datasets: [
    {
      label: 'Revenue',
      backgroundColor: '#7DCBAB',
      data: []
    }
  ]
})

const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      beginAtZero: true
    }
  }
})

const fetchAndUpdateData = async (year) => {
  try {
    const salesData = await fetchSalesData(year)
    chartData.value.labels = salesData.map((item) => item.date)
    chartData.value.datasets[0].data = salesData.map((item) => item.revenue)
  } catch (error) {
    console.error('Error fetching sales data:', error)
  }
}

const getYear = () => {
  return selectedYear.value === 'This Year'
    ? new Date().getFullYear()
    : new Date().getFullYear() - 1
}

onMounted(async () => {
  const year = getYear()
  await fetchAndUpdateData(year)
})

watch(selectedYear, async () => {
  const year = getYear()
  await fetchAndUpdateData(year)
})
</script>

<template>
  <div class="w-full h-full p-4 bg-white">
    <div class="flex justify-end mb-4">
      <select v-model="selectedYear" class="p-2 border rounded">
        <option v-for="option in yearOptions" :key="option" :value="option">
          {{ option }}
        </option>
      </select>
    </div>
    <BarChart :chart-data="chartData" :chart-options="chartOptions" />
  </div>
</template>
