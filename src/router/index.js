import { createRouter, createWebHistory } from 'vue-router'
import { isAuthenticated } from '@/services/auth_service'

import AboutView from '@/views/AboutView.vue'
import HomeView from '@/views/HomeView.vue'
import RolesPage from '@/views/RolesPage.vue'
import CategoriesPage from '@/views/CategoriesPage.vue'
import RestaurantsPage from '@/views/RestaurantsPage.vue'
import MenusPage from '@/views/MenusPage.vue'
import RegisterPage from '@/views/RegisterPage.vue'
import LoginPage from '@/views/LoginPage.vue'
import UsersPage from '@/views/UsersPage.vue'
import WelcomePage from '@/views/WelcomePage.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: false }
    },
    {
      path: '/about',
      name: 'about',      
      component: AboutView,
      meta: { requiresAuth: false }
    },
    {
      path: '/roles',
      name: 'RolesPage',      
      component: RolesPage,
      meta: { requiresAuth: true }
    },
    {
      path: '/categories',
      name: 'CategoriesPage',      
      component: CategoriesPage,
      meta: { requiresAuth: true }
    },    
    {
      path: '/restaurants',
      name: 'RestaurantsPage',      
      component: RestaurantsPage,
      meta: { requiresAuth: true }
    },    
    {
      path: '/menus',
      name: 'MenusPage',      
      component: MenusPage,
      meta: { requiresAuth: true }
    },   
    {
      path: '/users',
      name: 'UsersPage',      
      component: UsersPage,
      meta: { requiresAuth: true }
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterPage,
      meta: { requiresAuth: false }
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
      meta: { requiresAuth: false }
    },
    {
      path: '/welcome',
      name: 'WelcomePage',
      component: WelcomePage,
      meta: { requiresAuth: true }
    }
  ],
})

router.beforeEach((to, from, next) => {
  
  //Protect only routes that need auth
  if (to.meta.requiresAuth && !isAuthenticated.value) {
    next('/login')

  //Prevent logged-in users from going to login/register
  } else if (
    (to.path === '/login' || to.path === '/register') && isAuthenticated.value
  ) {
    next('/welcome')

  } else {
    next()
  }
})

export default router
