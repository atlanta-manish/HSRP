<template>
  <!-- Global Loader -->
  <!-- <GlobalLoader v-if="isLoading" message="Loading..." /> -->

  <div class="max-w-6xl mx-auto px-4 shadhow">
    <div class="relative flex items-center justify-between mb-14">
      <!-- Gradient Line -->
      <div class="absolute top-1/2 left-0 w-full h-2 bg-gradient-to-r from-blue-300 via-blue-500 to-green-600 z-0"
        style="transform: translateY(-50%)"></div>

      <!-- Steps -->
      <template v-for="(step, index) in steps" :key="index">
        <div class="relative z-10 flex flex-col items-center w-full text-center h-24">
          <!-- Step Circle -->
          <div :class="[
            'h-12 w-12 rounded-full flex items-center justify-center font-bold shadow-md transition duration-300',
            currentStep > index
              ? 'bg-green-600 text-white'
              : currentStep === index
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-500',
          ]">
            <CheckIcon v-if="currentStep > index" class="h-6 w-6 text-white" />
            <span v-else>{{ index + 1 }}</span>
          </div>
          <!-- Step Label -->
          <span :class="[
            'mt-2 text-xs font-semibold transition',
            currentStep > index
              ? 'text-gray-600'
              : currentStep === index
                ? 'text-blue-700'
                : 'text-gray-600',
          ]">
            {{ step }}
          </span>
        </div>
      </template>
    </div>

    <!-- Step Content Card -->
    <div class="transition-all duration-300">
      <!-- Title -->
      <h2 class="text-2xl font-extrabold text-center text-gray-600 mb-8 tracking-tight">
        {{ currentStep === 0 ? 'Check Service Availability' : '' }}
      </h2>

      <div class="space-y-8 p-8">
        <!-- Step 0: Service Availability -->
        <div v-if="currentStep === 0">
          <div class="flex flex-col md:flex-row gap-4">
            <input v-model="pincode" type="text" maxlength="6" placeholder="Enter Pincode"
              class="flex-1 border border-gray-300 rounded-2xl px-4 py-3 text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button @click="checkServiceAvailability"
              class="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-4 py-2 rounded-2xl shadow-lg transition-all">
              Search
            </button>
          </div>

          <!-- Availability Message -->
          <div class="mt-6 text-center">
            <div v-if="isServiceAvailable">
              <p class="text-gray-600 font-bold text-lg">Service is available!</p>
              <button class="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-3xl font-semibold shadow"
                @click="getClientProgress">
                Proceed to Book
              </button>
            </div>
            <p v-else-if="message" class="text-red-500 text-xm mt-2">{{ message }}</p>
          </div>
        </div>

        <!-- Other Steps -->
        <div v-else>
          <UserDetails v-if="currentStep === 1" @submitSuccess="handleSubmitSuccess" @cityChanged="cityChanged"
            @stateChanged="stateChanged" @pincodeChanged="pincodeChanged" />
          <OtpVerification v-if="currentStep === 2" :data="stepData" @submitSuccess="handleSubmitSuccess" />
          <VehicleDetails v-if="currentStep === 3" :data="stepData" @submitSuccess="handleSubmitSuccess" />
          <DeliveryMode v-if="currentStep === 4" :data="stepData" @submitSuccess="handleSubmitSuccess" :pincode="pincode"
            />
          <Payment v-if="currentStep === 5" :data="stepData" @submitSuccess="handleSubmitSuccess" />
          <Calender v-if="currentStep === 6" :data="stepData" @submitSuccess="handleSubmitSuccess" />
          <PaymentReciept v-if="currentStep === 7" :data="stepData" @submitSuccess="handleSubmitSuccess" />
        </div>
      </div>

      <!-- Error Message -->
      <div v-if="errorMessage" class="mt-8 text-center text-red-600 font-medium">
        {{ errorMessage }}
      </div>
    </div>
  </div>
</template>


<script setup>
import UserDetails from './UserDetails.vue'
import OtpVerification from './OtpVerification.vue'
import VehicleDetails from './VehicleDetails.vue'
import { API_BASE_URL } from '@/config/api'
import DeliveryMode from './DeliveryMode.vue'
import Calender from './Calender.vue'
import Payment from './Payment.vue'
import PaymentReciept from './PaymentReciept.vue'
import { CheckIcon } from '@heroicons/vue/24/solid'
import { ref, onBeforeUnmount, onMounted } from 'vue'
import { useRoute, useRouter, onBeforeRouteLeave } from 'vue-router'



const steps = ['Check Service Availablity', 'Details', 'Mobile Verification', 'Vehicle Info', 'Delivery Mode', 'Payment', 'Select Date', 'Receipt Download']
const currentStep = ref(0)
const pincode = ref('')
const city = ref('')
const state = ref('')
const isServiceAvailable = ref(false)
const message = ref('')
const errorMessage = ref('')
const successMessage = ref('')
const isLoading = ref(false)

const stepData = ref({})


const router = useRouter()
const isFormDirty = ref(false)




const goToNextStep = () => currentStep.value++
function markFormDirty() {
  isFormDirty.value = true
}

const handleSubmitSuccess = (responseData) => {
  if (responseData?.status) {
    stepData.value = responseData.data,
      successMessage.value = responseData.data,

      goToNextStep()
  } else {
    errorMessage.value = responseData.message || 'Unknown error occurred.'
  }
}

const checkServiceAvailability = async () => {
  markFormDirty()
  message.value = ''

  if (!pincode.value || pincode.value.length !== 6) {
    message.value = 'Please enter a valid 6-digit pincode.'
    return
  }

  isLoading.value = true

  try {
    const response = await fetch(`${API_BASE_URL}/check-service-availablity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pincode: pincode.value })
    })

    const result = await response.json()

    if (result.status && result.data) {
      isServiceAvailable.value = true
    } else {
      isServiceAvailable.value = false
      message.value = result.message || 'No service available at this location.'
    }
  } catch (error) {
    console.error(error)
    isServiceAvailable.value = false
    message.value = 'Something went wrong. Please try again.'
  } finally {
    isLoading.value = false
  }
}
const getClientProgress = async () => {
  isLoading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    const response = await fetch(`${API_BASE_URL}/get-order-progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ start: true }),
    })

    const result = await response.json()
    console.log('Client Progress Response:', result) // Add this

    if (result.status && result.data && typeof result.data.step === 'number') {
      currentStep.value = result.data.step
      successMessage.value = result.message
    } else {
      errorMessage.value = 'Invalid step data received.'
    }
  } catch (err) {
    console.error('Error fetching progress:', err)
    errorMessage.value = 'Something went wrong. Please try again later.'
  } finally {
    isLoading.value = false
  }
}

function cityChanged(city_id) {

  city.value = city_id;

}

function stateChanged(state_id) {

  state.value = state_id;
}

function pincodeChanged(pincode) {

  pincode.value = pincode;
}

const route = useRoute()

onMounted(() => {
  if (route.query.query == 'continue') {
    const hsrpRequestId = route.query.hsrp_request_id
    const cityId = route.query.city_id
    const stateId = route.query.state_id
    const step = parseInt(route.query.step, 10) || 0

    stepData.value = { hsrp_request_id: hsrpRequestId }
    city.value = cityId
    state.value = stateId
    currentStep.value = step

  }

})

onMounted(() => {
  window.addEventListener('beforeunload', confirmExitOnBrowserClose)
})

onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', confirmExitOnBrowserClose)
})

onBeforeRouteLeave((to, from, next) => {
  if (isFormDirty.value) {
    if (confirm('Do you really want to stop order booking?')) {
      next()
    } else {
      next(false)
    }
  } else {
    next()
  }
})

// Intercept tab close / refresh
function confirmExitOnBrowserClose(e) {
  if (isFormDirty.value) {
    e.preventDefault()
    e.returnValue = ''
    return ''
  }
}


</script>
