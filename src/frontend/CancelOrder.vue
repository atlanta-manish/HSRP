<template>
  <DefaultLayout>
    <section class="min-h-screen py-12 px-4">
      <div class="max-w-2xl mt-20 mx-auto bg-white p-8 rounded-3xl shadow-2xl">
        <h2 class="text-3xl font-bold text-blue-700 mb-8 text-center">
          Cancel Your HSRP Order
        </h2>

        <!-- Input Fields -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <label class="block text-sm font-semibold mb-2 text-gray-700">Order ID</label>
            <input v-model="query" type="text" placeholder="Enter Order ID"
              class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
          </div>
          <div>
            <label class="block text-sm font-semibold mb-2 text-gray-700">Mobile Number</label>
            <input v-model="mobile" type="tel" placeholder="Enter Registered Mobile Number"
              class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500" />
          </div>
        </div>

        <!-- Reason Dropdown -->
        <div class="mb-6">
          <label class="block text-sm font-semibold mb-2 text-gray-700">Reason for Cancellation</label>
          <select v-model="reason"
            class="w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400">
            <option disabled value="">Select a Reason</option>
            <option value="incorrect_vehicle_info">Incorrect Vehicle Information</option>
            <option value="duplicate_order">Duplicate Order</option>
            <option value="changed_mind">Changed My Mind</option>
            <option value="payment_failed">Payment Failed</option>
            <option value="other">Other</option>
          </select>
        </div>

        <!-- Send OTP Button -->
        <button v-if="!otpSent" @click="sendOtp" :disabled="loading || !query || !mobile || !reason"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-50">
          {{ loading ? 'Sending OTP...' : 'Send OTP' }}
        </button>

        <!-- OTP Input + Cancel Confirmation -->
        <transition name="fade">
          <div v-if="otpSent" class="mt-6 space-y-4">
            <p class="text-sm text-gray-700">An OTP has been sent to your registered mobile number.</p>
            <input v-model="otp" type="text" maxlength="6" placeholder="Enter OTP"
              class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />

            <button @click="verifyOtpAndCancel" :disabled="loading"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-50">
              {{ loading ? 'Verifying...' : 'Confirm Cancellation' }}
            </button>
          </div>
        </transition>

        <!-- Feedback -->
        <div v-if="error" class="mt-4 text-red-600 text-sm">{{ error }}</div>
        <div v-if="success" class="mt-4 text-green-600 text-sm">{{ success }}</div>
      </div>
    </section>
  </DefaultLayout>
</template>

<script>
import DefaultLayout from '@/layout/DefaultLayout.vue'
import axios from 'axios'

export default {
  name: 'CancelOrderPage',
  components: {
    DefaultLayout,
  },
  data() {
    return {
      query: '',
      mobile: '',
      reason: '',
      otp: '',
      loading: false,
      otpSent: false,
      success: '',
      error: '',
    }
  },
  methods: {
    async sendOtp() {
      this.success = ''
      this.error = ''
      this.otpSent = true
    },

    async verifyOtpAndCancel() {
      this.loading = true
      this.error = ''
      this.success = ''

      try {
        if (this.otp.length < 6) {
          this.$toast.error('OTP Cannot be less than 6 digits')
          return
        }

        const payload = {
          query: this.query,
          mobile: this.mobile,
          reason: this.reason,
        }

        const response = await axios.post(`${this.$apiBase}/cancel-order`, payload, {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          }
        })

        if (response.data && response.data.status) {
          this.success = 'Order has been successfully cancelled.'
          this.query = ''
          this.mobile = ''
          this.reason = ''
          this.otp = ''
          this.otpSent = false;
          this.$toast.success('Order has been successfully cancelled.')
        } else {
          const errorMessage = response.data?.message || 'Failed to cancel order.'
          this.$toast.error(errorMessage)
        }
      } catch (err) {
        console.error('Error in verifyOtpAndCancel:', err)
        this.$toast.error(err.response?.data?.message || err.message || 'An error occurred while processing your request.')
      } finally {
        this.loading = false
      }
    },

  },
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
