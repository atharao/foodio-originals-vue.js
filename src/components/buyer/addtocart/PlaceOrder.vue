<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-lg shadow-lg">
      <h2 class="text-lg font-semibold mb-4">Confirm Order</h2>
      <p>Are you sure you want to place this order?</p>
      <div class="mt-4 flex justify-end gap-2">
        <button @click="$emit('cancelOrder')" class="px-4 py-2 bg-gray-300 rounded">Cancel</button>
        <button
          @click="$emit('confirmOrder')"
          class="px-4 py-2 bg-[#FF7629] hover:bg-[#ed7629] text-white rounded"
        >
          Confirm
        </button>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped></style>
