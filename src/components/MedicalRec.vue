<script setup>
import '@fortawesome/fontawesome-free/css/all.css';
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
    
        <div class="mt-10 p-6">
            <i class="fa fa-file-medical text-7xl text-blue-400 text-center w-full"></i>
        </div>

        <div class="container-xl lg:container flex justify-center mt-10 mx-10">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 bg-white w-full max-w-screen-lg">
                <div class="rounded-xl shadow-2xl bg-white p-3">
                    <h1 class="text-black text-xl">Medical records</h1>
                    <router-link to="/medics" class="flex items-center text-grey-400 p-3 hover:text-blue-600">
                        <i class="fas fa-file-medical mr-2 text-blue-400"></i>
                        Medical records
                    </router-link>
                    <router-link to="/test-results" class="flex items-center text-grey-400 p-3 hover:text-blue-600">
                        <i class="fas fa-file-alt mr-2 text-blue-400"></i>
                        Test Result
                    </router-link>
                    <router-link to="/past-visits" class="flex items-center text-grey-400 p-3 hover:text-blue-600">
                        <i class="fas fa-history mr-2 text-blue-400"></i>
                        Past Visit
                    </router-link>
                </div>

                <div class="rounded-xl shadow-2xl bg-white p-3">
                    <h1 class="text-black text-xl">Health records</h1>
                    <router-link to="/health-records" class="flex items-center text-grey-400 p-3 hover:text-blue-600">
                        <i class="fas fa-notes-medical mr-2 text-blue-400"></i>
                        Medical records
                    </router-link>
                    <router-link to="/pregnancy-resources" class="flex items-center text-grey-400 p-3 hover:text-blue-600">
                        <i class="fas fa-baby mr-2 text-blue-400"></i>
                        Pregnancy Resources
                    </router-link>
                    <router-link to="/past-visits-health" class="flex items-center text-grey-400 p-3 hover:text-blue-600">
                        <i class="fas fa-history mr-2 text-blue-400"></i>
                        Past Visit
                    </router-link>
                </div>

                <div class="rounded-xl shadow-2xl bg-white p-3">
                    <h1 class="text-black text-xl">Medical Information</h1>
                    <router-link to="/ordering-details" class="flex items-center text-grey-400 p-3 hover:text-blue-600">
                        <i class="fas fa-shopping-cart mr-2 text-blue-400"></i>
                        Ordering Detail
                    </router-link>
                    <router-link to="/sdi-certification" class="flex items-center text-grey-400 p-3 hover:text-blue-600">
                        <i class="fas fa-certificate mr-2 text-blue-400"></i>
                        SDI certification
                    </router-link>
                    <router-link to="/track-requests" class="flex items-center text-grey-400 p-3 hover:text-blue-600">
                        <i class="fas fa-tracking mr-2 text-blue-400"></i>
                        Track Existing Requests
                    </router-link>
                </div>
            </div>
        </div>
    
    
</template>