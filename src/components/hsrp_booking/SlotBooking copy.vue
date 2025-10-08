<template>
    <div class="max-w-xl h-screen mx-auto p-6">
        <h2 class="text-2xl font-semibold text-center mb-6">Slot Booking Charges</h2>

        <GlobalLoader v-if="isLoading" message="Fetching charges..." />

        <div v-else class="mb-6 bg-white p-4 rounded shadow">
            <!-- Delivery Mode -->
            <div class="mb-4">
                <label class="block mb-1 text-sm font-medium">Delivery Mode</label>
                <select v-model="delivery_mode" @change="fetchCharges" class="w-full border px-3 py-2 rounded">
                    <option disabled value="">Select delivery mode</option>
                    <option value="home">Home Delivery</option>
                    <option value="fitment_center">Fitment Center</option>
                </select>
            </div>

            <!-- Charges -->
            <div v-if="charges" class="bg-white shadow-md rounded-lg p-6 m-6">
                <div class="grid grid-cols-2 gap-4 text-gray-700 text-sm">
                    <div class="font-medium">Base Charge</div>
                    <div>₹ {{ charges.base_charge }}</div>

                    <template v-if="delivery_mode === 'home'">
                        <div class="font-medium">Delivery Charge</div>
                        <div>₹ {{ charges.delivery_charge }}</div>
                    </template>

                    <div class="font-medium">GST</div>
                    <div>₹ {{ charges.gst }}</div>

                    <div class="font-medium text-lg">Total Charge</div>
                    <div class="text-lg font-semibold">₹ {{ charges.total_charge }}</div>
                </div>
            </div>


            <!-- Appointment Date -->
            <div class="mb-4">
                <label class="block mb-1 text-sm font-medium">Select Date</label>
                <input type="date" v-model="appointment_date" @change="fetchSlots"
                    class="w-full border px-3 py-2 rounded" />
            </div>

            <!-- Available Slots -->
            <div class="mb-4">
                <label class="block mb-1 text-sm font-medium">Select Time Slot</label>

                <div v-if="appointment_date">
                    <div v-if="slots.length">
                        <select v-model="selected_slot">
                            <option v-for="slot in slots" :key="slot.time" :value="slot.time">
                                {{ slot.time }} ({{ slot.available }} left)
                            </option>
                        </select>
                    </div>
                    <div v-else class="text-sm text-red-500">
                        No slots available for selected date.
                    </div>
                </div>
                <div v-else class="text-sm text-gray-400 italic">Please select a date first.</div>
            </div>




            <!-- Book Appointment Button -->
            <div class="text-center mt-4">
                <button @click="bookAppointment" class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                    Book Appointment
                </button>
            </div>
        </div>



        <!-- Error -->
        <div v-if="errorMessage" class="mb-4 text-red-500 text-center">
            {{ errorMessage }}
        </div>

        <!-- Success -->
        <div v-if="successMessage" class="mb-4 text-green-500 text-center">
            {{ successMessage }}
        </div>
    </div>
</template>


<script setup>
import { ref } from 'vue'
import { API_BASE_URL } from '@/config/api'

import flatpickr from 'flatpickr'
import 'flatpickr/dist/flatpickr.min.css'
import { onMounted, watch } from 'vue'


const delivery_mode = ref('')
const appointment_date = ref('')
const slots = ref([])
const selected_slot = ref('')
const flatpickrRef = ref(null)
const disabledDates = ref([])


const charges = ref(null)
const errorMessage = ref('')
const successMessage = ref('')
const isLoading = ref(false)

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

        const res = await fetch(`${API_BASE_URL}/hsrp-charges`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ delivery_mode: delivery_mode.value }),
        })

        const result = await res.json()
        if (result.status) {
            charges.value = result.data
        } else {
            errorMessage.value = result.message
        }
    } catch (err) {
        errorMessage.value = 'Something went wrong.'
    } finally {
        isLoading.value = false
    }
}

const fetchSlots = async () => {
    if (!appointment_date.value) return

    try {
        isLoading.value = true
        const res = await fetch(`${API_BASE_URL}/get-slots`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                delivery_mode: delivery_mode.value,
                center_id: 1,
                slot: selected_slot.value,
                date: appointment_date.value, // Add this if your backend expects the date
            }),
        })

        const result = await res.json()
        if (result.status) {
            slots.value = result.data.available_slots;

        } else {
            slots.value = []
            errorMessage.value = result.message
        }
    } catch (err) {
        errorMessage.value = 'Error loading slots.'
    } finally {
        isLoading.value = false
    }
}


const bookAppointment = async () => {
    errorMessage.value = ''
    successMessage.value = ''

    if (!selected_slot.value || !appointment_date.value || !delivery_mode.value) {
        errorMessage.value = 'Please fill all fields before booking.'
        return
    }

    try {
        isLoading.value = true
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
            errorMessage.value = result.message
        }
    } catch (err) {
        errorMessage.value = 'Something went wrong while booking.'
    } finally {
        isLoading.value = false
    }
}

</script>