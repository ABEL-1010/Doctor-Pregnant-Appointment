<script setup>
  import { ref } from 'vue'
  const properties = ref([
    {
        id: 1,
        title: 'Preventive Care',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et dui vel turpis consectetur scelerisque. Nulla facilisi. Nulla facilisi.',
        button:'Get Care',
        buttonPath:'/Get-Care'
    },
    {
        id: 2,
        title: 'Pharmacy',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et dui vel turpis consectetur scelerisque. Nulla facilisi. Nulla facilisi.',
        button:'Visit Pharmacy',
        buttonPath:'/Pharmacy'
    },
    {
        id: 3,
        title: 'Appointments',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et dui vel turpis consectetur scelerisque. Nulla facilisi. Nulla facilisi.',
        button:'Book now',
        buttonPath:'/Booking'
    }, 
    
    {
        id:4,
        title: 'Travelling',
        description: 'share your location consectetur adipiscing elit. Sed et dui vel turpis consectetur scele',
        button:'Get Help',
        buttonPath:'/Help'
    },
  ])

 </script>
<template>
  <div class="container-xl lg:container m-2 flex">
  <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2 p-2 rounded-xl ">
    <div v-for="property in properties" :key="property.id" class="p-4 bg-white rounded-xl shadow-none relative">
      <div class="h-[16em] w-full border-2 border-[rgba(75,30,133,0.5)] rounded-[1.5em] 
        bg-gradient-to-br from-[rgba(75,30,133,1)] to-[rgba(75,30,133,0.01)] 
        text-white font-nunito p-4 flex flex-col justify-center gap-3 backdrop-blur-[12px]">
        <div class="text-left">
          <h1 class="text-[2em] font-medium">{{ property.title }}</h1>
          <p class="text-[0.85em]">{{ property.description }}</p>
        </div>

        <router-link :to="property.buttonPath" class="h-fit w-fit">
            <button class="px-4 py-1 border rounded-full flex justify-center items-center gap-2 overflow-hidden group hover:translate-y-[0.125em] duration-200 backdrop-blur-[12px]">
              <p>{{ property.button }}</p> 
            </button>
          </router-link>
      </div>
    </div>
  </div>
</div>
  <div class="flex items-center justify-center bg-white ">     
    <div class="my-10 w-[24em] shadow-2xl  pb-6 p-4 pl-2 text-center">
        <h1 class="text-lg font-bold pb-2 text-blue-500">Get Care</h1>
        <div class="p-3 m-3 shadow-inner">
        <p class="pl-4">Covid-19 Vaccine & Testing</p>
        <p class="pl-4">Go to past info Go to past info</p>
        </div>
        <div class="p-3 m-3 shadow-inner">
        <p class="pl-4">Get care now</p>
        <p class="pl-4">Go to past info Go to past info</p>
        </div>
        <div class="p-3 m-3 shadow-inner mb-6">
        <p class="pl-4">All Care options</p>
        <p class="pl-4">Go to past info Go to past info</p>
        </div>
    </div>
    </div>

</template>