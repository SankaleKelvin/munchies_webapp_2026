<template>
  <v-main>
    <v-container>
      <v-card>
        <v-card-title>Register User</v-card-title>
        <v-card-text>Provide the user details and password.</v-card-text>
        <form @submit.prevent="register">
          <v-text-field v-model="name" label="Name"></v-text-field>

          <v-text-field v-model="email" label="E-mail"></v-text-field>

          <v-text-field v-model="password" label="Password"></v-text-field>

          <v-text-field v-model="password_confirmation" label="Confirm Password"></v-text-field>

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

const name = ref('')
const email = ref('')
const password = ref('')
const password_confirmation = ref('')

async function register() {
  try {
    const response = await axios.post("http://127.0.0.1:8000/api/register-user", {
        "name": name.value,
        "email": email.value,
        "password": password.value,
        "password_confirmation": password_confirmation.value
    });
    
    console.log(response.data);
  } catch (error) {}
}
</script>
