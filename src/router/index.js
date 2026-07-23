import { createRouter, createWebHistory } from 'vue-router'

import AboutView from '@/views/AboutView.vue'
import HomeView from '@/views/HomeView.vue'
import RolesPage from '@/views/RolesPage.vue'
import CategoriesPage from '@/views/CategoriesPage.vue'
import RestaurantsPage from '@/views/RestaurantsPage.vue'
import MenusPage from '@/views/MenusPage.vue'
import RegisterPage from '@/views/RegisterPage.vue'
import LoginPage from '@/views/LoginPage.vue'
import UsersPage from '@/views/UsersPage.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',      
      component: AboutView,
    },
    {
      path: '/roles',
      name: 'RolesPage',      
      component: RolesPage,
    },
    {
      path: '/categories',
      name: 'CategoriesPage',      
      component: CategoriesPage,
    },    
    {
      path: '/restaurants',
      name: 'RestaurantsPage',      
      component: RestaurantsPage,
    },    
    {
      path: '/menus',
      name: 'MenusPage',      
      component: MenusPage,
    },   
    {
      path: '/users',
      name: 'UsersPage',      
      component: UsersPage,
    },
    {
      path: '/register',
      name: RegisterPage,
      component: RegisterPage
    },
    {
      path: '/login',
      name: LoginPage,
      component: LoginPage
    }
  ],
})

export default router
