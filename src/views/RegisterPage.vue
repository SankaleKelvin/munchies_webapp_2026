<template>
  <v-main>
    <v-container>
      <v-card>
        <v-card-title>Register User</v-card-title>
        <v-card-text>Provide the user details and password.</v-card-text>
        <form @submit.prevent="register">
          <v-row>
            <v-col cols="6">
              <v-text-field v-model="name" label="Name"></v-text-field>
            </v-col>
            <v-col cols="6">
              <v-text-field v-model="email" label="Email" type="email"></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-file-input
                v-model="user_image"
                accept="image/png, image/jpg, image/jpeg"
                placeholder="Upload your image"
                label="User Photo"
                outlined
              ></v-file-input>
            </v-col>
            <v-col cols="4">
              <v-text-field v-model="password" label="Password" type="password"></v-text-field>
            </v-col>
            <v-col cols="4">
              <v-text-field
                v-model="password_confirmation"
                label="Confirm Password"
                type="password"
              ></v-text-field>
            </v-col>

            <v-col cols="4" md="4">
              <v-select
                v-model="role_id"
                :items="rolesStore.roles"
                item-title="name"
                item-value="id"
                label="Choose a Role"
                clearable
              ></v-select>
            </v-col>
          </v-row>

          <v-btn class="me-4" type="submit"> submit </v-btn>

          <v-btn> clear </v-btn>
        </form>
      </v-card>
    </v-container>
  </v-main>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import axios from 'axios'
import { useRolesStore } from '@/stores/roles'

const rolesStore = useRolesStore()

const name = ref('')
const email = ref('')
const password = ref('')
const password_confirmation = ref('')
const user_image = ref('')
const role_id = ref('')

onMounted(() => {
  rolesStore.fetchRoles()
})

async function register() {
  alert("SUBMIT")
  try {
    const formData = new FormData()
    formData.append('name', name.value);
    formData.append('email', email.value);
    formData.append('password', password.value);
    formData.append('password_confirmation', password_confirmation.value);
    formData.append('user_image', user_image.value);
    formData.append('role_id', role_id.value);
    
    const response = await axios.post('http://127.0.0.1:8000/api/register-user', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    console.log(response.data)
  } catch (error) {}
}
</script>
