<script setup>
import ayder from '@/assets/ayder.jpg'
import { ref } from 'vue';



</script>
<template>
      <header class="p-4 flex items-center justify-between bg-white shadow-md">
        <h1 class="text-2xl text-bllue-700 font-bold">Ayder Hospital</h1>
        <div class="flex items-center">
        <nav class="ml-4">
            <router-link to="/home" class="text-blue-700 hover:text-blue-900 mr-4 ">Home</router-link>
            <router-link to="/messages" class="text-blue-700 hover:text-blue-900 mr-4 ">Messages</router-link>
            <router-link to="/medical-records" class="text-blue-700 hover:text-blue-900 mr-4 ">Medical Records</router-link>
            <router-link to="/" class="text-blue-700 hover:text-blue-900 mr-4 ">Log out</router-link>
        </nav>
        </div>
    </header>
    <div class=" p-6 bg-blue-300 mb-10 relative w-full h-[10em]">
        <h1 class=" text-2xl text-white">Welcome, [Name]</h1>
        <p class="p-2 ">enqae dehan metsakum</p>
    </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4  mb-20 mx-20">
        <div class="relative overflow-hidden border-2 border-white shadow-xl rounded-[1em]">
          <div class="absolute inset-y-0 left-0 w-4 bg-red-500 rounded-l-[0.5em]"></div>
          <div class="p-4 bg-white rounded-[1.5em]">
            <h1 class="text-xl">Next Appointment</h1>
            <p class="text-gray-500 p-3">Feb 5 you have an appointment</p>
          </div>
        </div>

        <div class="relative overflow-hidden border-2 border-white shadow-xl rounded-[1em]">
          <div class="absolute inset-y-0 left-0 w-4 bg-blue-500 rounded-l-[0.5em]"></div>
          <div class="p-4 bg-white rounded-[1.5em]">
            <h1 class="text-xl">24/7 Support</h1>
            <p class="text-gray-500 p-3">Round-the-clock assistance for your peace of mind</p>
          </div>
        </div>

        <div class="relative overflow-hidden border-2 border-white shadow-xl rounded-[1em]">
          <div class="absolute inset-y-0 left-0 w-4 bg-green-500 rounded-l-[0.5em]"></div>
          <div class="p-4 bg-white rounded-[1.5em]">
            <h1 class="text-xl">Go to past info</h1>
            <p class="text-gray-500 p-3">Go to past info Summaries are available</p>
          </div>
        </div>
    </div>
     
</template>