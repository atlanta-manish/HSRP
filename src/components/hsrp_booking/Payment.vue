<template>

  <div class="max-w-md mx-auto mt-10 p-6">
    <h2 class="text-2xl font-semibold text-center mb-6">
      Pay Online ₹{{ amount }}
    </h2>


    <div v-if="error" class="text-red-600 text-center text-sm mb-4">
      {{ message }}
    </div>

    <div v-if="submitSuccess" class="text-green-600 text-center text-sm mb-4">
      {{ message }}
    </div>

    <button
      @click="payNow"
      :disabled="isLoading || submitSuccess"
      class="w-full py-3 px-5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition duration-200"
    >
      {{ isLoading ? 'Processing...' : 'Pay Now' }}
    </button>
  </div>
</template>


<script setup>
import { ref, onMounted, getCurrentInstance, defineProps, defineEmits } from 'vue'

const { appContext } = getCurrentInstance()
const apiBase = appContext.config.globalProperties.$apiBase
const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})
const emit = defineEmits(['submitSuccess'])

const hsrpData = ref({})
const amount = ref(0)
const isLoading = ref(false)
const error = ref(false)
const submitSuccess = ref(false)
const message = ref('')


const fetchHSRPDetails = async () => {
  try {
    const res = await fetch(`${apiBase}/hsrp-details`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        hsrp_request_id: props.data?.hsrp_request_id
      })
    })
    const result = await res.json()

    if (!result.status) throw new Error('Unable to fetch HSRP details')

    hsrpData.value = result.data
    amount.value = parseFloat(result.data.total_charge)
  } catch (err) {
    error.value = true
    message.value = err.message
  }
}

onMounted(async () => {
  await fetchHSRPDetails()


  if (typeof Razorpay === 'undefined') {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    document.body.appendChild(script)
  }
})


const payNow = async () => {
  error.value = false
  message.value = ''
  isLoading.value = true

  try {
    const res = await fetch(`${apiBase}/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: amount.value,
        hsrp_request_id: props.data?.hsrp_request_id
      })
    })

    const result = await res.json()
    if (!res.ok || !result.order_id) throw new Error(result.message || 'Order creation failed')

    const options = {
      key: result.key,
      amount: amount.value * 100, // Razorpay expects the amount in paise
      currency: 'INR',
      name: 'HSRP App',
      description: 'Payment for Service',
      order_id: result.order_id,
      handler: async function (response) {
        try {
          const verifyRes = await fetch(`${apiBase}/verify-payment`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              hsrp_request_id: props.data?.hsrp_request_id
            })
          })

          const verifyResult = await verifyRes.json()
          if (!verifyRes.ok || verifyResult.status !== 'success') {
            throw new Error(verifyResult.message || 'Verification failed')
          }

          submitSuccess.value = true
          message.value = verifyResult.message || 'Payment successful!'
          emit('submitSuccess', {
            status: true,
            data: result.data
          });
        } catch (verifyErr) {
          error.value = true
          message.value = verifyErr.message
        }
      },
      prefill: {
        name: hsrpData.value.name,
        email: hsrpData.value.email,
        contact: hsrpData.value.phone
      },
      theme: {
        color: '#22c55e'
      }
    }

    const rzp = new Razorpay(options)
    rzp.open()
  } catch (err) {
    error.value = true
    message.value = err.message
  } finally {
    isLoading.value = false
  }
}
const formatDate = (dateStr) => {
  const options = { day: '2-digit', month: 'long', year: 'numeric' }
  return new Date(dateStr).toLocaleDateString('en-IN', options)
}

</script>
