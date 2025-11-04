<script setup>
import { RouterLink, useRoute } from 'vue-router';

// Function to check if the current route matches the link
const isActiveLink = (link) => {
  const route = useRoute();
  return route.path === link;
};
</script>

<template>
  <nav class="bg-white text-black p-4 mb-3 border-b border-gray-300">
    <div class="container mx-auto flex justify-between items-center">
      <div class="flex-1">
        <RouterLink to="/contact" class="hover:underline">Contact Us</RouterLink>
      </div>
      <div class="justify-center flex-1">
        <h1 class="text-xl font-bold text-blue-400">Ayder Hospital</h1>
      </div>
      <div class="flex space-x-4">
        <RouterLink
          to="/SignIn"
          :class="[
            isActiveLink('/SignIn')
              ? 'bg-blue-400 text-white rounded-[1.5em] p-1'
              : 'hover:text-blue-600'
          ]"
        >
          Sign In
        </RouterLink>
        <RouterLink
          to="/Register"
          class="hover:underline bg-blue-400 text-white rounded-[1.5em] p-1"
        >
          Register
        </RouterLink>
      </div>
    </div>
  </nav>
</template>
