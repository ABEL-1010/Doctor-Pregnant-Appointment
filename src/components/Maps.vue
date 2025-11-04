<script setup>
import { ref } from 'vue';
import map from '@/assets/map.jpg';
const properties = ref([
    {
        id:1,
        name: "Hospitals in MK",
        type: "The graph above illustrates the number of pregnant patients served by our hospital over the past years. It highlights the steady increase in patient intake, reflecting our commitment to providing continuous care for expectant mothers. The graph tients served by our hospital over the past years. reflecting our commitment to providing continuous care for expectant mothers.",
        image: map,
    },
    {
        id:2,
        name: "Hospitals in MK",
        type: "The data showcases significant milestones, such as the introduction of new prenatal programs and the enhancement of our maternity facilities, which have contributed to the upward trend in patient numbers. This consistent growth emphasizes our dedication to supporting the health and well-being of mothers throughout their pregnancy journey and during childbirth.",
        image: map,
    },
    
    
])
</script>
<template>
    <div class="container-xl lg:container m-6 ">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 p-2  relative">
        <div v-for="property in properties" :key="property.id" class="p-4 bg-white rounded-xl shadow-none relative">
            <div class="mb-6 text-center"> 
                <h3 class="text-2xl m-3">Hospital Zweleda</h3>
                <p class="text-2xl m-3 font-bold">25,254</p>
            </div>
            <div class="relative h-72 w-70 mx-auto"> 
                <img :src="property.image" alt="home" class="absolute inset-0 rounded-full object-cover h-full w-full" />
            </div>
            <div class="mb-6 p-4 "> 
                <h3 class="text-xl font-bold text-center text-blue-500">{{ property.name }}</h3>
                <p class="text-gray-500 text-left p-3">{{ property.type }}</p>
            </div>
        </div>
    </div>
    </div>
</template>