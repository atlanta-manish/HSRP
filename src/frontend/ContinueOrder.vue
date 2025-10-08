<template>
  <DefaultLayout>
    <div class="container mx-auto px-4 py-12">
      <Card widthClass="max-w-md mx-auto">
        <h1 class="text-2xl font-bold mb-6 text-center">Continue Your Order</h1>

        <form @submit.prevent="submitForm" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input v-model="phone" type="tel" placeholder="Enter your phone"
              class="w-full border border-gray-300 rounded-md p-2" required />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Vehicle Number</label>
            <input v-model="vehicleNumber" type="text" placeholder="Enter your vehicle number"
              class="w-full border border-gray-300 rounded-md p-2" required />
          </div>

          <button type="submit" :disabled="isLoading"
            class="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">
            {{ isLoading ? 'Submitting...' : 'Continue Order' }}
          </button>

          <p v-if="message" class="text-sm text-red-600 mt-2 text-center">{{ message }}</p>
        </form>
      </Card>
    </div>
  </DefaultLayout>
</template>

<script>
import DefaultLayout from '@/layout/DefaultLayout.vue'
import Card from '@/components/Card.vue'
import { ref } from 'vue'
import axios from 'axios'
import { API_BASE_URL } from '@/config/api'

export default {
  name: 'ContinueOrder',
  components: {
    DefaultLayout,
    Card,
  },
  data() {
    return {
      phone: '',
      vehicleNumber: '',
      isLoading: ref(false),
      message: ref(''),
      data: ref(null),
    }
  },
  methods: {
    async submitForm() {
      this.isLoading = true
      this.message = ''
      this.data = null

      try {
        const response = await axios.post(`${API_BASE_URL}/continue-order`, {
          phone: this.phone,
          vehicle_number: this.vehicleNumber,
        })

        this.data = response.data
       // console.log('Order continuation data:', this.data)

        if (this.data.status) {
          const d = this.data.data
          this.$router.push({
            path: '/book-hsrp',
            query: {
              query: 'continue',
              hsrp_request_id: d.id,
              state_id: d.state_id,
              city_id: d.city_id,
              step: d.step + 1,
            },
          })
        }

      } catch (error) {
        this.message = error.response?.data?.message || 'An error occurred'
      } finally {
        this.isLoading = false
      }
    },
  },
}
</script>
