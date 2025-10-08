<template>
  <div class="max-w-xl mx-auto">
    <h2 class="text-2xl font-bold text-center text-gray-500 mb-8">Choose HSRP Delivery Mode</h2>

    <GlobalLoader v-if="isLoading" message="Fetching charges..." />

    <div v-else class="bg-white p-6 bg-gray-50 space-y-6">

      <!-- Delivery Mode -->
      <div>
        <select v-model="delivery_mode"
          class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          <option disabled value="">-- Choose an option --</option>
          <option value="home">Home Delivery</option>
          <option value="fitment_center">Fitment Center</option>
        </select>
      </div>

      <!-- Charges Display -->
      <div v-if="delivery_mode" class="p-2 rounded-lg">

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Choose Dealer</label>
          <select v-model="selectedDealerId"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4">
            <option disabled value="">-- Select Dealer --</option>
            <option v-for="dealer in dealers" :key="dealer.id" :value="dealer.id">
              {{ dealer.name }} {{ `(${dealer.address})` }}
            </option>
          </select>
        </div>

        <div v-if="charges" class="grid grid-cols-2 bg-yellow-100 rounded-xl p-2 gap-4 text-sm text-gray-700">
          <div class="font-medium">Base Charge</div>
          <div>₹ {{ charges.base_charge || 0 }}</div>

          <template v-if="delivery_mode === 'home'">
            <div class="font-medium">Delivery Charge</div>
            <div>₹ {{ charges.delivery_charge || 0 }}</div>
          </template>

          <div class="font-medium">GST</div>
          <div>₹ {{ charges.gst || 0 }}</div>

          <div class="font-semibold text-base text-gray-800">Total</div>
          <div class="text-base font-bold text-gray-700">₹ {{ charges.total_charge || 0 }}</div>
        </div>
      </div>

      <div class="col-span-2 flex justify-center">
        <button @click="setDeliveryMode"
          class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-150">
          <span v-if="isLoading">⏳</span>
          <span v-else>Continue</span>
        </button>
      </div>
    </div>

    <!-- Error & Success Messages -->
    <div v-if="errorMessage" class="mt-4 text-center text-red-600 font-medium">
      {{ errorMessage }}
    </div>
    <div v-if="successMessage" class="mt-4 text-center text-green-600 font-medium">
      {{ successMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref, watch, getCurrentInstance, defineProps, defineEmits, onMounted } from 'vue'
const { appContext } = getCurrentInstance()
const apiBase = appContext.config.globalProperties.$apiBase
const props = defineProps({
  data: {
    type: Object,
    required: true
  },
  pincode: {
    type: String,
    required: true
  },
})
const emit = defineEmits(['submitSuccess'])

const dealers = ref([])
const delivery_mode = ref('home')
const charges = ref(null)
const errorMessage = ref('')
const successMessage = ref('')
const isLoading = ref(false)
const selectedDealerId = ref('')


const fetchCharges = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  charges.value = null

  if (!delivery_mode.value) {
    errorMessage.value = 'Please select a delivery mode.'
    return
  }

  try {
    isLoading.value = true
    const res = await fetch(`${apiBase}/hsrp-charges`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hsrp_request_id: props.data?.hsrp_request_id,
        delivery_mode: delivery_mode.value,
        dealer_id: selectedDealerId.value,
        type: 'fresh',
      }),
    })

    const result = await res.json()
    if (result.status) {
      charges.value = result.data
    } else {
      errorMessage.value = result.message
    }
  } catch (err) {
    console.error(err)
    errorMessage.value = 'Something went wrong while fetching charges.'
  } finally {
    isLoading.value = false
  }
}

const fetchDealersByCity = async () => {
  const pincode = props.pincode

  if (!pincode) return

  try {
    const res = await fetch(`${apiBase}/get-dealer-by-city`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pincode: pincode }),
    })

    const result = await res.json()

    if (result.status && result.data?.dealers?.length) {
      dealers.value = result.data.dealers

    } else {
      console.warn('No dealers found or invalid response')
    }
  } catch (err) {
    console.error('Error fetching dealers:', err)
  }
}

// Automatically run when the component mounts
onMounted(() => {
  fetchDealersByCity()
})



watch([selectedDealerId, delivery_mode], ([newDealer, newMode], [oldDealer, oldMode]) => {
  if (newDealer && newMode) {
    fetchCharges()
  }
}, { immediate: true })

const setDeliveryMode = async () => {

  if(selectedDealerId.value == ''){
    errorMessage.value = 'Please select a dealer.'
    return
  }
  try {
    const res = await fetch(`${apiBase}/set-delivery-mode`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hsrp_request_id: props.data?.hsrp_request_id,
        delivery_mode: delivery_mode.value,
        dealer_id: selectedDealerId.value,
        type: 'fresh',
      }),
    })

    const result = await res.json()
    if (result.status) {
      successMessage.value = 'Delivery mode set successfully!'
      emit('submitSuccess', {
        status: true,
        data: result.data
      })
    } else {
      errorMessage.value = result.message
    }
  } catch (err) {
    console.error('Error in setDeliveryMode:', err)
    errorMessage.value = 'Something went wrong while setting delivery mode.'
  }
}

</script>
