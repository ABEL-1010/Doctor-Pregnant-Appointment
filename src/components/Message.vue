<script setup>
 import '@fortawesome/fontawesome-free/css/all.css';
 import { ref } from 'vue';

// Reactive property to control visibility
const questions = ref([
  {
    question: "How do I schedule an appointment?",
    answer: "You can access your medical records by logging into your patient portal or contacting your healthcare provider."
  },
  {
    question: "What should I bring to my first appointment?",
    answer: "You may need your medical records for various reasons such as continuity of care, legal matters, or personal records."
  },
  {
    question: "How do I get my test results?",
    answer: "You can access your medical records by logging into your patient portal or contacting your healthcare provider."
  },
  {
    question: "How do I access my medical records?",
    answer: "You can access your medical records by logging into your patient portal or contacting your healthcare provider."
  },
  // Add more questions and answers as needed
]);
// Array to track which question is active
const activeIndex = ref(-1);
// Method to toggle visibility based on index
const toggleAnswer = (index) => {
  activeIndex.value = (activeIndex.value === index) ? -1 : index;
};
// Method to check if a question is active
const isActive = (index) => {
  return activeIndex.value === index;
}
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
    <div class="justify-center items-center m-20 mb-10 ">
        <i class="fas fa-message text-7xl text-yellow-400 text-center  w-full"></i>
        <h3 class="text-center text-2xl font-bold p-4">Frequently Asked Questions</h3>
    </div>
    <section class="container-xl lg:container flex  justify-center">
        <div class="grid md:grid-cols-1 lg:grid-cols-2 gap-4 bg-white w-full max-w-screen-lg">
        <div class="p-4 border border-gray-100 rounded-xl bg-gray-200" v-for="(item, index) in questions" :key="index">
            <div @click="toggleAnswer(index)" class="flex items-center cursor-pointer">
            <label class="text-black  text-lg mr-2 ml-12">{{ item.question }}</label>
            <i :class="['fas', isActive(index) ? 'fa-chevron-up' : 'fa-chevron-down', 'text-black']"></i>
            </div>
            <div v-if="isActive(index)" class="mt-3 text-black ml-12">
            <p>{{ item.answer }}</p>
            </div>
        </div>
        </div>
    </section>
</template>

