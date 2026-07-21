<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
import Footer from './components/FooterSection.vue'
</script>

<template>
  <v-app>
    <NavBar />
    <v-content>
      <RouterView></RouterView>
    </v-content>
    <Footer></Footer>
  </v-app>
</template>