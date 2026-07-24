<template>
  <v-main>
    <v-container fluid class="pa-4">
      <v-row align="center" justify="center" style="min-height: 60vh">
        <v-col cols="10" sm="8" md="6" lg="4">
          <v-card elevation="6" rounded="xl" class="pa-6">
            <div class="text-center mb-4">
              <div class="text-h5 font-weight-medium">Welcome back</div>

              <div class="text-subtitle-1 text-secondary">Sign in to access your account</div>
            </div>

            <v-form @submit.prevent="handleLogin">
              <v-text-field
                v-model="email"
                label="Email"
                required
                prepend-inner-icon="mdi-email"
                type="email"
              />

              <v-text-field
                v-model="password"
                label="Password"
                required
                prepend-inner-icon="mdi-lock"
                :type="showPassword ? 'text' : 'password'"
              />

              <v-row class="mt-4" justify="center">
                <v-btn type="button" variant="outlined" @click="clear" :disabled="loading">
                  Clear
                </v-btn>

                <v-btn class="ms-4" color="primary" type="submit" :loading="loading">
                  Sign in
                </v-btn>
              </v-row>
            </v-form>

            <v-divider class="my-6" />

            <div class="text-center">
              <h3 class="text-secondary">
                Don't have an account?
                <RouterLink to="/register"> register </RouterLink>
              </h3>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <v-snackbar v-model="snackbar" :color="snackbarColor" location="top right">
        {{ snackbarMessage }}
      </v-snackbar>
    </v-container>
  </v-main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/services/auth_service'

const router = useRouter()

const email = ref('')
const password = ref('')

const showPassword = ref(false)

const loading = ref(false)

const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')

function showMessage(message, color) {
  snackbarMessage.value = message
  snackbarColor.value = color
  snackbar.value = true
}

function clear() {
  email.value = ''
  password.value = ''
}

async function handleLogin() {
  loading.value = true

  try {
    const user = await login({
      email: email.value,
      password: password.value,
    })

    showMessage('Login Successful!', 'success')

    setTimeout(() => {
      // window.location.href = '/welcome'
    }, 1000)
  } catch (error) {
    showMessage(
      error.response?.data?.message || 'Login Failed',

      'error',
    )
  } finally {
    loading.value = false
  }
}
</script>
