<template>
  <v-main>
    <v-container fluid class="pa-4">
      <v-row align="center" justify="center" style="min-height: 80vh">
        <v-col cols="11" sm="9" md="7" lg="5">
          <v-card elevation="6" rounded="xl" class="pa-6">
            <div class="text-center mb-4">
              <div class="text-h5 font-weight-medium">Create Account</div>

              <div class="text-subtitle-1 text-secondary">Register a new system user</div>
            </div>

            <v-snackbar v-model="snackbar" color="success" timeout="4000">
              {{ message }}

              <template v-slot:actions>
                <v-btn variant="text" @click="snackbar = false"> Close </v-btn>
              </template>
            </v-snackbar>

            <v-form @submit.prevent="register">
              <v-text-field
                v-model="name"
                label="Full Name"
                prepend-inner-icon="mdi-account"
                required
              />

              <v-text-field
                v-model="email"
                label="Email"
                type="email"
                prepend-inner-icon="mdi-email"
                required
              />

              <v-file-input
                v-model="user_image"
                label="Profile Photo"
                accept="image/png,image/jpeg,image/jpg"
                prepend-inner-icon="mdi-camera"
                show-size
                @update:modelValue="previewImage"
              />

              <v-row v-if="imagePreview" justify="center" class="mb-4">
                <v-avatar size="120">
                  <v-img :src="imagePreview" cover />
                </v-avatar>
              </v-row>

              <v-text-field
                v-model="password"
                label="Password"
                type="password"
                prepend-inner-icon="mdi-lock"
                required
              />

              <v-text-field
                v-model="password_confirmation"
                label="Confirm Password"
                type="password"
                prepend-inner-icon="mdi-lock-check"
                required
              />

              <v-select
                v-model="role_id"
                :items="rolesStore.roles"
                item-title="name"
                item-value="id"
                label="Assign Role"
                prepend-inner-icon="mdi-account-group"
                clearable
              />

              <v-row class="mt-4" justify="center">
                <v-btn type="button" variant="outlined" @click="clear"> Clear </v-btn>

                <v-btn class="ms-4" color="primary" type="submit"> Register </v-btn>
              </v-row>
            </v-form>

            <v-divider class="my-6" />

            <div class="text-center">
              <h3 class="text-secondary">
                Already have an account?

                <RouterLink to="/login"> Sign in </RouterLink>
              </h3>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import axios from 'axios'
import { useRolesStore } from '@/stores/roles'

const rolesStore = useRolesStore()

const snackbar = ref(false)
const message = ref('')

const name = ref('')
const email = ref('')
const password = ref('')
const password_confirmation = ref('')
const user_image = ref(null)
const role_id = ref(null)

const imagePreview = ref(null)

onMounted(() => {
  rolesStore.fetchRoles()
})

function previewImage(file) {
  if (file) {
    imagePreview.value = URL.createObjectURL(file)
  } else {
    imagePreview.value = null
  }
}

function clear() {
  name.value = ''
  email.value = ''
  password.value = ''
  password_confirmation.value = ''
  user_image.value = null
  role_id.value = null
  imagePreview.value = null
}

async function register() {
  try {
    const formData = new FormData()

    formData.append('name', name.value)
    formData.append('email', email.value)
    formData.append('password', password.value)
    formData.append('password_confirmation', password_confirmation.value)

    if (user_image.value) {
      formData.append('user_image', user_image.value)
    }

    formData.append('role_id', role_id.value)

    const response = await axios.post('http://127.0.0.1:8000/api/register-user', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    message.value = response.data.Message
    snackbar.value = true

    clear()
  } catch (error) {
    console.log(error)
  }
}
</script>
