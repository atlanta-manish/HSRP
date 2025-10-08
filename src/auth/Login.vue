<template>
  <DefaultLayout>
    <div
      class="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style="background-image: url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80');"
    >
      <!-- Overlay -->
      <div class="absolute inset-0 bg-black bg-opacity-70 backdrop-blur-sm"></div>

      <!-- Glassmorphic Card -->
      <div
        class="relative z-10 bg-white bg-opacity-20 backdrop-blur-lg shadow-2xl rounded-3xl px-10 py-12 w-full max-w-md border border-white border-opacity-20"
      >
        <!-- Logo -->
        <!-- <div class="flex justify-center mb-6">
          <img
            src=""
            alt="HSRP Logo"
            class="h-16 w-auto"
          />
        </div> -->

        <h1 class="text-3xl font-extrabold rounded-full max-w-md text-center text-white mb-6 tracking-wide drop-shadow">
          Sign In
        </h1>

        <form @submit.prevent="login" class="space-y-6">
          <p v-if="loginError" class="text-red-500 text-center font-medium">
            {{ loginError }}
          </p>

          <div>
            <label for="email" class="block text-sm font-medium text-white mb-1">Email</label>
            <input
              id="email"
              type="email"
              v-model="email"
              autocomplete="email"
              placeholder="you@example.com"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
            <p v-if="errors.email" class="text-xs text-red-500 mt-1">{{ errors.email[0] }}</p>
          </div>

          <div>
            <label for="password" class="block text-sm font-medium text-white mb-1">Password</label>
            <input
              id="password"
              type="password"
              v-model="password"
              autocomplete="current-password"
              placeholder="Enter your password"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
            <p v-if="errors.password" class="text-xs text-red-500 mt-1">{{ errors.password[0] }}</p>
          </div>

          <button
            type="submit"
            class="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg transition-all duration-300"
          >
            Sign In
          </button>
      
        </form>
        <button
          type="button"
          @click="goToForgotPassword"
          class="text-sm text-blue-200 hover:text-white underline bg-transparent p-0 m-0 font-medium transition-all duration-200 mt-1"
        >
          Forgot Password?
        </button>

        <p class="mt-6 text-center text-xs text-white text-opacity-70 select-none">
          © 2025 HSRP Portal. All rights reserved.
        </p>
      </div>
    </div>
  </DefaultLayout>
</template>

<script>
import { useAuth } from '@/composables/useAuth';
import DefaultLayout from '@/layout/DefaultLayout.vue';

export default {
  components: {
    DefaultLayout
  },
  name: "LoginPage",
  data() {
    return {
      email: '',
      password: '',
      errors: {},
      loginError: ''
    };
  },
  setup() {
    const { setToken } = useAuth()
    return { setToken }
  },
  methods: {
    goToForgotPassword() {
      this.$router.push('/forgot-password');
    },
    async login() {
      this.errors = {};
      this.loginError = '';
      const url = `${this.$apiBase}/login`;

      const sanitize = (str) => {
        if (typeof str !== 'string') return '';
        return str.replace(/<.*?script.*?>.*?<\/.*?script.*?>/gi, '').trim();
      };
      const safeEmail = sanitize(this.email);
      const safePassword = sanitize(this.password);


      try {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: safeEmail,
            password: safePassword,
          }),
        });

        if (response.status === 422) {
          const errorData = await response.json();
          this.errors = errorData.errors || {};
          return;
        }

        if (!response.ok) {
          const errorData = await response.json();
          this.loginError = errorData.message || 'Login failed';
          return;
        }

        const data = await response.json();
        
        localStorage.setItem('role', data.role);
        this.setToken(data.token);

        //  Redirect based on user role
        switch (data.role) {
  case 'admin':
    this.$router.push('/admin/dashboard');
    break;
  case 'support':
    this.$router.push('/support/dashboard');
    break;
  case 'operator':
    this.$router.push('/operator/dashboard');
    break;
  case 'dealer':
  case 'rfc':
    this.$router.push('/dealer/dashboard');
    break;
  case 'printer':
    this.$router.push('/printer/dashboard');
    break;
  case 'account':
    this.$router.push('/account/dashboard');
    break;
  case 'oem':
    this.$router.push('/oem/dashboard');
    break;
  case 'factory':
    this.$router.push('/factory/dashboard');
    break;
  default:
    this.loginError = 'Unknown role. Please contact administrator.';
    break;
}


      } catch (err) {
        this.loginError = 'An error occurred during login.';
        console.error(err);
      }
    },
  },
  created() {
    const token = localStorage.getItem('token');
    if (token) {
      this.$router.push('/admin/dashboard');
    }
  }
};
</script>




<style scoped>
/* Optional: custom styles */
</style>
