<template>
    <div>
      <h2 class="text-xl font-semibold mb-4">Step 3: Enter Your Address</h2>
  
      <div class="mb-4">
        <label class="block text-sm">State</label>
        <select v-model="state" class="w-full border p-2 rounded">
          <option disabled value="">Select State</option>
          <option v-for="stateOption in states" :key="stateOption" :value="stateOption">{{ stateOption }}</option>
        </select>
      </div>
  
      <div class="mb-4">
        <label class="block text-sm">District</label>
        <select v-model="district" class="w-full border p-2 rounded">
          <option disabled value="">Select District</option>
          <option v-for="districtOption in districts" :key="districtOption" :value="districtOption">{{ districtOption }}</option>
        </select>
      </div>
  
      <div class="mb-4">
        <label class="block text-sm">Pincode</label>
        <input
          v-model="pincode"
          class="w-full border p-2 rounded"
          placeholder="Your pincode"
          type="number"
        />
      </div>
  
      <div class="mb-4">
        <label class="block text-sm">Address Line</label>
        <input
          v-model="addressLine"
          class="w-full border p-2 rounded"
          placeholder="Street, Area, Locality"
        />
      </div>
  
      <div v-if="formError" class="text-red-500 mb-2">All fields are required</div>
  
      <button @click="submitAddress" class="bg-blue-600 text-white px-4 py-2 rounded">
        Continue
      </button>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  
  const emit = defineEmits(['address-details-submitted'])
  
  const state = ref('')
  const district = ref('')
  const pincode = ref('')
  const addressLine = ref('')
  const formError = ref(false)
  
  const states = ref(['State 1', 'State 2', 'State 3'])
  const districts = ref(['District 1', 'District 2', 'District 3'])
  
  const submitAddress = () => {
    if (state.value && district.value && pincode.value && addressLine.value) {
      formError.value = false
      emit('address-details-submitted')
    } else {
      formError.value = true
    }
  }
  </script>
  