<script setup>
import { ref } from 'vue';
const properties = ref([
    {
        id: 1,
        title: 'Adoption',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et dui vel turpis consectetur scelerisque. Nulla facilisi. Nulla facilisi.'
    },
    {
        id: 2,
        title: 'Health',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et dui vel turpis consectetur scelerisque. Nulla facilisi. Nulla facilisi.'
    },
    {
        id: 3,
        title: 'rising',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et dui vel turpis consectetur scelerisque. Nulla facilisi. Nulla facilisi.'
    },

])
</script>
<template>
   <div class="flex justify-center items-center h-full text-black  text-3xl p-2 ">
    <h1 class="bg-gradient-to-r from-blue-500 to-gray-400 bg-clip-text text-transparent  ">other facility that our hospital Provides</h1>
   </div>

   <div class="container-xl lg:container m-2 justify-center ml-6 pl-6">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-2 p-2 rounded-xl relative">
        <div v-for="property in properties" :key="property.id" class="p-4 bg-white rounded-xl shadow-none relative">
            <div class="h-[16em] w-full border-2 border-[rgba(75,30,133,0.5)] rounded-[1.5em] 
              bg-gradient-to-r   from-white to-white to-gray-200 
              text-black font-nunito p-4  justify-center backdrop-blur-[12px] mb-10">
            <div class="text-left">
            <h1 class="text-[2em] font-medium">{{ property.title }}</h1>
            <p class="text-[0.85em]">{{ property.description }}
            </p>
            </div>

            <button class="h-fit w-fit px-4 py-1 border rounded-full flex justify-center items-center gap-2 overflow-hidden group hover:translate-y-[0.125em] duration-200 backdrop-blur-[12px]">
            <p>Button</p>
            </button>
        </div>
        </div>
        </div>
   </div>
</template>

