<template>
  <v-main>
    <v-container>
      <v-card>
        <v-card-title>Login User</v-card-title>
        <v-card-text>Provide the login details.</v-card-text>
        <form @submit.prevent="login">
          <v-text-field v-model="email" label="E-mail"></v-text-field>

          <v-text-field v-model="password" label="Password" type="password"></v-text-field>

          <v-btn class="me-4" type="submit"> submit </v-btn>

          <v-btn> clear </v-btn>
        </form>
      </v-card>
    </v-container>
  </v-main>
</template>
<script setup>
import { ref } from 'vue'
import axios from 'axios'

const email = ref('')
const password = ref('')

async function login() {
  try {
    const response = await axios.post("http://127.0.0.1:8000/api/login-user", {
        "email": email.value,
        "password": password.value,
    });

    localStorage.setItem('user', JSON.stringify(response.data.User))
    localStorage.setItem('token', response.data.token)

    console.log(response.data);
  } catch (error) {}
}
</script>
