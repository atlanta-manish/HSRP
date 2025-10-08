<template>
    <DefaultLayout>
      <!-- Global loader -->
      <GlobalLoader v-if="loading" message="Loading fitment locations..." />
  
      <!-- Main Content -->
      <div class="mt-40 flex items-center justify-center" v-else>
        <div class="bg-white shadow-xl rounded-2xl p-8 w-full max-w-xl transition-all">
          <h1 class="text-3xl font-semibold text-gray-800 mb-6 text-center">
            Check Service Availability In Your Area
          </h1>
  
          <div class="flex gap-2">
            <input
              v-model="pincode"
              type="text"
              maxlength="6"
              placeholder="Enter Pincode"
              class="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              @click="fetchFitmentLocations"
              class="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition"
            >
              Search
            </button>
          </div>
  
          <div class="mt-6">
            <div v-if="locations.length > 0">
              <h2 class="text-lg font-medium text-gray-700 mb-2">Available Locations:</h2>
              <div class="grid grid-cols-1 gap-3">
                <div
                  v-for="(location, index) in locations"
                  :key="index"
                  class="bg-blue-50 border border-blue-200 rounded-lg p-3 text-blue-800 font-semibold shadow-sm"
                >
                  {{ location.location }}
                </div>
              </div>
            </div>
  
            <div v-else-if="message" class="text-red-500 text-center mt-4">
              {{ message }}
            </div>
          </div>
        </div>
      </div>
    </DefaultLayout>
  </template>
  
  <script setup>
  import DefaultLayout from '@/layout/DefaultLayout.vue'
  import { ref } from 'vue'
  import { API_BASE_URL } from '@/config/api'
  
  const pincode = ref('')
  const locations = ref([])
  const message = ref('')
  const loading = ref(false)
  
  const fetchFitmentLocations = async () => {
    message.value = ''
    locations.value = []
  
    if (!pincode.value || pincode.value.length !== 6) {
      message.value = 'Please enter a valid 6-digit pincode.'
      return
    }
  
    loading.value = true
    try {
      const response = await fetch(`${API_BASE_URL}/check-service-availablity`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ pincode: pincode.value })
      })
  
      const result = await response.json()
  
      if (result.status && result.data?.fitment_locations?.length > 0) {
        locations.value = result.data.fitment_locations
      } else {
        message.value = result.message || 'No fitment locations found.'
      }
    } catch (error) {
      message.value = 'Something went wrong. Please try again.'
      console.error(error)
    } finally {
      loading.value = false
    }
  }
  </script>
  