<template>
  <!-- SIDEBAR -->
  <v-navigation-drawer v-model="drawer" color="teal-darken-1" dark app>
    <v-layout column align-center>
      <v-flex class="my-2 mx-auto text-center">
        <v-avatar size="100">
          <v-img src="https://picsum.photos/1920/1080?random"></v-img>
        </v-avatar>
        <p class="white--text subheading mt-1 text-center">Username</p>
      </v-flex>
    </v-layout>

    <v-list flat>
      <v-list-item
        v-for="path in paths"
        :key="path.text"
        :to="path.route"
        router
        active-class="border"
      >
        <v-list-item-content class="d-flex align-center">
          <v-icon>{{ path.icon }}</v-icon>
          <span class="ml-2">{{ path.text }}</span>
        </v-list-item-content>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>

  <!-- APP BAR -->
  <v-app-bar color="teal darken-4">
    <v-app-bar-nav-icon @click.stop="drawer = !drawer" />

    <v-toolbar-title class="text-uppercase">
      <span class="font-weight-light">Munchies Cafe</span>
    </v-toolbar-title>

    <v-spacer />

    <!-- MENU DROPDOWN -->
    <v-menu offset-y>
      <template v-slot:activator="{ props }">
        <v-btn text v-bind="props">
          <v-icon left>mdi-chevron-down</v-icon>
          <span>Menu</span>
        </v-btn>
      </template>

      <v-list>
        <v-list-item v-for="path in paths" :key="path.text" :to="path.route" router>
          <v-list-item-title>{{ path.text }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>

    <v-btn @click="handleAuthAction">
      <v-icon left>
        {{ isAuthenticated ? 'mdi-logout' : 'mdi-login' }}
      </v-icon>
      {{ isAuthenticated ? 'Logout' : 'Login' }}
    </v-btn>
  </v-app-bar>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { isAuthenticated ,logout as logoutService } from '@/services/auth_service'

const router = useRouter()
const drawer = ref(!!isAuthenticated.value)

const guestPaths = [
  { icon: 'mdi-home', text: 'Home', route: '/' },
  { icon: 'mdi-information', text: 'About Us', route: '/about' },
  { icon: 'mdi-account-plus', text: 'Register', route: '/register' },
]

const authPaths = [
  { icon: 'mdi-view-dashboard', text: 'Dashboard', route: '/' },
  { icon: 'mdi-shield-account', text: 'Roles', route: '/roles' },
  { icon: 'mdi-shape', text: 'Categories', route: '/categories' },
  { icon: 'mdi-store', text: 'Restaurants', route: '/restaurants' },
  { icon: 'mdi-food', text: 'Menus', route: '/menus' },
]

const paths = computed(() => (isAuthenticated.value ? authPaths : guestPaths))

async function handleAuthAction() {
  if (isAuthenticated.value) {
    await logoutService()
    router.push('/login')
  } else {
    router.push('/login')
  }
}
</script>

<style scoped>
.border {
  border-left: 4px solid #0ba518;
}
</style>
