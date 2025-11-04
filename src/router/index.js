import { createRouter, createWebHistory } from 'vue-router'

import LandingView from '@/views/LandingView.vue'
import SignInView from '@/views/SignInView.vue'
import HomeView from '@/views/HomeView.vue'
import MedicalRecView from '@/views/MedicalRecView.vue'
import MessageView from '@/views/MessageView.vue'

const routes = [
    {
      path: '/SignIn',
      name: 'SignIn',
      component: SignInView,
    },
    {
      path: '/',
      name: 'Landing',
      component: LandingView,
    },
    {
      path: '/home',
      name: 'Home',
      component: HomeView,
    },
    {
      path: '/medical-records',
      name: 'Medical Records',
      component: MedicalRecView,
    },
    {
      path: '/messages',
      name: 'Messages',
      component: MessageView,
    },
]
const router = createRouter({
    history: createWebHistory(import.meta.env.Base_URL),
    routes,
  })
  
  export default router