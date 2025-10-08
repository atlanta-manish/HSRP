<template>
  <div class="max-w-md mx-auto">
    <h2 class="text-lg font-bold mb-4 text-center">Verify OTP</h2>

    <div class="mb-4 w-48 mx-auto">
      <BaseInput
        id="otp"
        v-model="otp"
        placeholder="Enter 4-digit OTP"
        maxlength="4"
        autocomplete="one-time-code"
        @keyup.enter="verifyOtp"
      />
    </div>

    <p v-if="otpError" class="text-red-500 text-center text-sm mb-2">{{ message }}</p>
    <p v-if="otpVerified" class="text-green-600 text-center text-sm mb-2">{{ message }}</p>

    <div class="flex justify-center mb-4">
      <BaseButton
        @click="verifyOtp"
        :disabled="isLoading || otpVerified"
      >
        {{ isLoading ? 'Verifying...' : 'Verify OTP' }}
      </BaseButton>
    </div>

    <!-- Resend OTP Section -->
    <div class="text-center" v-if="otpAttempted && !otpVerified">
      <button
        @click="resendOtp"
        class="text-sm text-blue-600 hover:underline disabled:text-gray-400"
        :disabled="resendTimer > 0 || isResending"
      >
        {{ resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP' }}
      </button>
      <p v-if="resendMessage" :class="resendSuccess ? 'text-green-500' : 'text-red-500'" class="mt-2 text-sm">
        {{ resendMessage }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, getCurrentInstance, defineProps, defineEmits } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseButton from '@/components/BaseButton.vue'
const { appContext } = getCurrentInstance()
const apiBase = appContext.config.globalProperties.$apiBase

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['submitSuccess'])

const otp = ref('')
const isLoading = ref(false)
const otpVerified = ref(false)
const otpError = ref(false)
const message = ref('')
const otpAttempted = ref(false)

const resendTimer = ref(0)
const isResending = ref(false)
const resendMessage = ref('')
const resendSuccess = ref(false)

const verifyOtp = async () => {
  if (!otp.value) {
    otpError.value = true
    message.value = 'Please enter OTP.'
    return
  }

  otpAttempted.value = true
  isLoading.value = true
  otpError.value = false
  message.value = ''

  try {
    const response = await fetch(`${apiBase}/client-otp-verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hsrp_request_id: props.data?.hsrp_request_id,
        otp: otp.value
      })
    })

    const result = await response.json()

    if (!response.ok || result.status === false) {
      throw new Error(result.message || 'Invalid OTP')
    }

    otpVerified.value = true
    message.value = result.message || 'OTP verified successfully.'

    emit('submitSuccess', {
      status: true,
      data: result.data
    })

  } catch (err) {
    otpError.value = true
    message.value = err.message
  } finally {
    isLoading.value = false
  }
}

const resendOtp = async () => {
  isResending.value = true
  resendMessage.value = ''
  resendSuccess.value = false

  try {
    const response = await fetch(`${apiBase}/client-otp-resend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hsrp_request_id: props.data?.hsrp_request_id
      })
    })

    const result = await response.json()

    if (!response.ok || result.status === false) {
      throw new Error(result.message || 'Failed to resend OTP')
    }

    resendMessage.value = result.message || 'OTP resent successfully.'
    resendSuccess.value = true
    startResendCountdown()

  } catch (err) {
    resendMessage.value = err.message
    resendSuccess.value = false
  } finally {
    isResending.value = false
  }
}

const startResendCountdown = () => {
  resendTimer.value = 30
  const interval = setInterval(() => {
    resendTimer.value--
    if (resendTimer.value <= 0) {
      clearInterval(interval)
    }
  }, 1000)
}
</script>
