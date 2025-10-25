<script setup lang="ts">
import AddedItem from '../generateqr/AddedItem.vue'
</script>

<template>
  <div class="bg-[#FFF5F0] w-screen p-4">
    <div class="h-full w-full bg-white flex justify-center items-center">
      <div class="h-full w-2/3 flex flex-col items-center justify-between gap-10">
        <div class="pt-10">
          <h1 class="text-2xl font-medium">Your QR has been generated!</h1>
        </div>
        <div class="w-[300px] h-[280px] border-2 p-10 border-[#444444]">
          <img
            src="../../../assets//seller/addproduct/qrcode/QR Code.png"
            alt=""
            class="h-full w-full"
          />
        </div>
        <div class="w-3/4 grid grid-cols-1 gap-4">
          <AddedItem />
        </div>
        <div>
          <h1 class="text-2xl font-medium">Please print the QR and stick it to your meal</h1>
        </div>
        <div class="flex justify-between gap-10 w-full mb-5 px-10">
          <button class="shadow-md text-white bg-[#FF7629] w-44 h-10">Finish</button>
          <button class="shadow-md text-[#FF7629] w-44 border-2 border-[#FF7629] h-10">
            Finish and Add new
          </button>
          <button class="text-[#FF7629]">Add to print Queue</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
1
