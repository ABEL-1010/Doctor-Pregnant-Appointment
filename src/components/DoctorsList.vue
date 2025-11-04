<script setup>
import { ref } from 'vue';
import preg from '@/assets/preg.jpg';

const properties = ref([
  {
    id: 1,
    type: "Specialist",
    name: "DR. Abreham",
    Email: "Ab@gmail.com",
    image: preg,
  },
  {
    id: 2,
    type: "Specialist",
    name: "DR. Jerry",
    Email: "jerry@gmail.com",
    image: preg,
  },
  {
    id: 3,
    type: "General Practitioner",
    name: "DR. Selam",
    Email: "selam@gmail.com",
    image: preg,
  },
  {
    id: 4,
    type: "Dentist",
    name: "DR. Abel",
    Email: "abel@gmail.com",
    image: preg,
  },
  {
    id: 5,
    type: "Dentist",
    name: "DR. Naod",
    Email: "naod@gmail.com",
  },
  
]);
</script>

<template>
    <div class="m-10 mt-15 justify-center">
        <h1 class="text-blue-500 text-center text-xl font-bold">Expert Doctors for Your Maternity Care</h1>
        <p class="text-gray-500 text-center p-4">Professional and compassionate maternity care throughout your pregnancy. Our experienced doctors are here to support you every step of the way.</p>
    </div>
  <div class="container-xl lg:container m-2">
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4 p-2 rounded-xl relative">
        <div v-for="property in properties" :key="property.id" class="p-4 bg-white rounded-xl shadow-none relative">
            <div class="relative h-24 w-24 mx-auto"> 
                <img :src="property.image" alt="home" class="absolute inset-0 rounded-full object-cover h-full w-full" />
            </div>
            <div class="mb-6 text-center"> 
                <h3 class="text-xl font-bold">{{ property.name }}</h3>
                <p class="text-gray-400">{{ property.type }}</p>
            </div>
            <div class="flex justify-between items-center mb-1"> 
                <h3 class="text-black text-s">{{ property.Email }}</h3>
                <div class="text-blue-500">
                    <button type="submit" class="w-full text-blue-500 rounded-md">More info</button>
                </div>
            </div>
        </div>
    </div>
</div>
</template>
