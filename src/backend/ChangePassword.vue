<template>
  <DefaultLayout>
    <div class="max-w-md mx-auto my-10 p-6 bg-white rounded-xl shadow shadow-blue-100">
      <GlobalLoader v-if="loading" message="Changing password..." />
      <h2 class="text-2xl font-bold text-blue-700 mb-4">Change Password</h2>
      <form @submit.prevent="submitChangePassword" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1" for="email">Email</label>
          <input
            v-model="form.email"
            type="email"
            id="email"
            class="w-full px-4 py-2 border border-gray-300 rounded"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1" for="password">New Password</label>
          <input
            v-model="form.password"
            type="password"
            id="password"
            class="w-full px-4 py-2 border border-gray-300 rounded"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1" for="password2">Confirm Password</label>
          <input
            v-model="form.password2"
            type="password"
            id="password2"
            class="w-full px-4 py-2 border border-gray-300 rounded"
          />
        </div>
        <div v-if="error" class="text-red-600 text-sm">{{ error }}</div>
        <div v-if="success" class="text-green-600 text-sm">{{ success }}</div>
        <button
          type="submit"
          class="w-full py-2 rounded bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg"
          :disabled="loading"
        >
          {{ loading ? 'Changing...' : 'Change Password' }}
        </button>
      </form>
    </div>
  </DefaultLayout>
</template>

<script>
import axios from 'axios'
import router from '@/router'
import GlobalLoader from '@/components/GlobalLoader.vue'
import DefaultLayout from '@/layout/DefaultLayout.vue'

export default {
  name: 'ChangePassword',
  components: {
    GlobalLoader,
    DefaultLayout
  },
  data() {
    return {
      form: {
        email: '',
        password: '',
        password2: ''
      },
      loading: false,
      error: '',
      success: ''
    }
  },
  methods: {
    async submitChangePassword() {
      this.error = ''
      this.success = ''
      if (!this.form.password || !this.form.password2) {
        this.error = 'Both fields are required.'
        return
      }
      if (this.form.password !== this.form.password2) {
        this.error = 'Passwords do not match.'
        return
      }
      this.loading = true
      try {
        const slug = this.getSlugFromUrl()
        const resp = await axios.post(
          `${this.$apiBase}/change-password`,
          {
            email: this.form.email,
            password: this.form.password,
            slug
          }
        )
        this.success = resp.data && resp.data.message ? resp.data.message : 'Password changed successfully.'
        this.form.password = ''
        this.form.password2 = ''
        setTimeout(() => {
          this.$router.push({ name: 'Login' })
        }, 1500)
      } catch (e) {
        this.error = (e.response && e.response.data && e.response.data.message) ? e.response.data.message : 'Failed to change password.'
      } finally {
        this.loading = false
      }
    },
    getSlugFromUrl() {
      const query = window.location.search.substring(1)
      return query || ''
    }
  }
}
</script>