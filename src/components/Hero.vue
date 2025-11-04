<script setup>
  import preg from '../assets/OIP.jpg';
  import demena from '../assets/demena.sl.jpg';
  import bWhite from '../assets/bWhite.jpg';
  import bWhitw from '../assets/bWhitw.jpg';
  import { ref, onMounted } from 'vue';
  
  // Reactive state for current index and images
  const currentIndex = ref(0);
  const images = ref([bWhite, bWhitw, preg, bWhite]);
  
  // Function to start the slideshow
  const startSlideshow = () => {
    setInterval(() => {
      currentIndex.value = (currentIndex.value + 1) % images.value.length;
    }, 4000); // Change image every 3 seconds
  };
  
  // Start the slideshow when the component is mounted
  onMounted(() => {
    startSlideshow();
  });
  </script>

<template>
    <section
    class="h-[36em] w-full border-2 border-[rgba(75,30,133,0.5)] rounded-[1.5em] 
              bg-gradient-to-br from-[rgba(173,216,230,1)] to-[rgba(211,211,211,0.01)] 
              text-black font-nunito p-4  justify-center backdrop-blur-[12px] mb-10">

      <div class="absolute inset-0 bg-black opacity-10"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div class="text-center m-6">
          <h2 class="text-2xl font-bold ">
            Ayder referral hospital, Welcome to Your Pregnancy Journey!
          </h2>
          <p class="my-4 mb-6 text-s ">
            Welcome to our healthcare platform, designed to support you every step of the way through your pregnancy. Here, you can easily manage appointments, access resources,
            and connect with healthcare professionals dedicated to your well-being and your baby's health.
            Ayder referral hospital, a hospital you can rely on and trust. Easily find and communicate with healthcare providers. 
            Integrate our high-quality information into your systems
          </p>
          
        </div>
        
        <div class="relative w-full h-64 overflow-hidden">
          <div class="flex justify-center items-center space-x-4">
            <img
              v-for="(image, index) in images"
              :key="index"
              :src="image"
              alt="Slideshow Image"
              :class="[
                'rounded-md shadow-md transition-all duration-1000',
                index === currentIndex ? 'h-64 w-64 scale-110' : 'h-48 w-48'
              ]"
            />
          </div>
        </div>
      </div>
    </section>
  </template>
  
  
  
  <style scoped>
  /* Additional styles if needed */
  </style>