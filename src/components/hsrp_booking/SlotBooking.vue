<template>
  <div class="p-6 max-w-2xl mx-auto">
    <h2 class="text-2xl font-semibold text-center mb-6">Slot Booking Charges</h2>

    <GlobalLoader v-if="isLoading" message="Processing..." />

    <div v-else class="bg-white p-6 rounded-2xl shadow-md space-y-6">

      <!-- Delivery Mode Selection -->
      <div>
        <label class="block text-sm font-semibold mb-2 text-gray-700">Select Delivery Mode</label>
        <div class="flex space-x-4">
          <button :class="[
            'flex-1 px-4 py-2 rounded-lg border text-center',
            delivery_mode === 'home'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-700 border-gray-300'
          ]" @click="selectMode('home')">
            🏠 Home Delivery
          </button>

          <button :class="[
            'flex-1 px-4 py-2 rounded-lg border text-center',
            delivery_mode === 'fitment_center'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-700 border-gray-300'
          ]" @click="selectMode('fitment_center')">
            🏢 Fitment Center
          </button>
        </div>
      </div>

      <!-- Charges -->
      <div v-if="charges" class="bg-gray-100 p-4 rounded-md shadow-inner">
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div class="font-medium">Base Charge</div>
          <div>₹ {{ charges.base_charge }}</div>

          <template v-if="delivery_mode === 'home'">
            <div class="font-medium">Delivery Charge</div>
            <div>₹ {{ charges.delivery_charge }}</div>
          </template>

          <div class="font-medium">GST</div>
          <div>₹ {{ charges.gst }}</div>

          <div class="font-semibold text-base">Total</div>
          <div class="text-base font-bold text-green-700">₹ {{ charges.total_charge }}</div>
        </div>
      </div>

      <!-- Date Picker -->
      <div v-if="delivery_mode && charges">
  <label class="block mb-1 text-sm font-medium">Select Date</label>
  <VueCal
    hide-view-selector
    :disable-views="['week', 'day', 'month']"
    :disable-date="disablePastDates"
    :selected-date="defaultDate"
    @cell-click="handleDateSelect"
  />
  <p v-if="appointment_date" class="text-sm mt-2 text-gray-700">
    Selected Date: <strong>{{ appointment_date }}</strong>
  </p>
</div>



      <!-- Slot Selector -->
      <div>
        <label class="block text-sm font-medium mb-1">Select Time Slot</label>
        <div v-if="appointment_date">
          <select v-if="slots.length" v-model="selected_slot" class="w-full border px-3 py-2 rounded">
            <option value="" disabled>Select a slot</option>
            <option v-for="slot in slots" :key="slot.time" :value="slot.time">
              {{ slot.time }} ({{ slot.available }} left)
            </option>
          </select>
          <p v-else class="text-sm text-red-500">No slots available for the selected date.</p>
        </div>
        <p v-else class="text-sm text-gray-400 italic">Please select a date first.</p>
      </div>

      <!-- Book Button -->
      <div class="text-center">
        <button @click="bookAppointment" class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Book Appointment
        </button>
      </div>
    </div>

    <!-- Feedback -->
    <div v-if="errorMessage" class="text-red-500 text-center mt-4">{{ errorMessage }}</div>
    <div v-if="successMessage" class="text-green-600 text-center mt-4">{{ successMessage }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import VueCal from 'vue-cal'
import 'vue-cal/dist/vuecal.css'
import { API_BASE_URL } from '@/config/api'

const delivery_mode = ref('')
const appointment_date = ref('')
const selected_slot = ref('')
const slots = ref([])
const charges = ref(null)
const errorMessage = ref('')
const successMessage = ref('')
const isLoading = ref(false)
const defaultDate = ref(new Date())


// Fetch charges based on selected mode
const fetchCharges = async () => {
  try {
    isLoading.value = true
    errorMessage.value = ''
    const res = await fetch(`${API_BASE_URL}/hsrp-charges`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ delivery_mode: delivery_mode.value }),
    })
    const result = await res.json()
    if (result.status) {
      charges.value = result.data
    } else {
      errorMessage.value = result.message || 'Failed to fetch charges.'
    }
  } catch (err) {
    errorMessage.value = 'Failed to fetch charges.'
  } finally {
    isLoading.value = false
  }
}

// Fetch time slots
const fetchSlots = async () => {
  if (!appointment_date.value || !delivery_mode.value) return

  try {
    isLoading.value = true
    const payload = {
      delivery_mode: delivery_mode.value,
      date: appointment_date.value,
    }

    if (delivery_mode.value === 'fitment_center') {
      payload.center_id = 1
    }

    const res = await fetch(`${API_BASE_URL}/get-slots`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    const result = await res.json()
    if (result.status) {
      slots.value = result.data.available_slots
    } else {
      slots.value = []
      errorMessage.value = result.message || 'No slots found.'
    }
  } catch (err) {
    slots.value = []
    errorMessage.value = 'Error loading slots.'
  } finally {
    isLoading.value = false
  }
}

// Book appointment
const bookAppointment = async () => {
  if (!selected_slot.value || !appointment_date.value || !delivery_mode.value) {
    errorMessage.value = 'Please complete all fields before booking.'
    return
  }

  try {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''

    const res = await fetch(`${API_BASE_URL}/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        delivery_mode: delivery_mode.value,
        date: appointment_date.value,
        slot: selected_slot.value,
      }),
    })

    const result = await res.json()
    if (result.status) {
      successMessage.value = result.message || 'Appointment booked successfully!'
    } else {
      errorMessage.value = result.message || 'Booking failed.'
    }
  } catch (err) {
    errorMessage.value = 'Something went wrong while booking.'
  } finally {
    isLoading.value = false
  }
}

// Handle calendar selection
const handleDateSelect = async ({ date }) => {
  const selected = new Date(date)
  appointment_date.value = selected.toISOString().split('T')[0]
  await fetchSlots()
}

// Disable past dates
const disablePastDates = (date) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date < today
}

const selectMode = async (mode) => {
  delivery_mode.value = mode
  charges.value = null
  appointment_date.value = ''
  selected_slot.value = ''
  slots.value = []
  defaultDate.value = new Date() // reset calendar view
  await fetchCharges()
}

</script>
