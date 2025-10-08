<template>
  <div class="max-w-7xl mx-auto">
    <h2 class="text-2xl font-semibold text-center mb-6">Vehicle Information</h2>
    <GlobalLoader v-if="isLoading" message="Processing..." />
    <ErrorAlert :errors="errors" />

    <form @submit.prevent="submitVehicleForm" class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <!-- Vehicle Number Field -->
      <div class="mb-4">
        <label for="vehicle_number" class="block text-sm font-medium text-gray-700">Vehicle Number</label>
        <BaseInput type="text" id="vehicle_number" v-model="formData.vehicle_number"
          placeholder="Enter vehicle number" />
      </div>

      <!-- Registration Number Field -->
      <div class="mb-4">
        <label for="registration_number" class="block text-sm font-medium text-gray-700">Registration Number</label>
        <BaseInput type="text" id="registration_number" v-model="formData.registration_number"
          placeholder="Enter registration number" />
      </div>

      <!-- Engine Number Field -->
      <div class="mb-4">
        <label for="engine_number" class="block text-sm font-medium text-gray-700">Engine Number</label>
        <BaseInput type="text" id="engine_number" v-model="formData.engine_number" placeholder="Enter engine number" />
      </div>



      <!-- Chassis Number Field -->
      <div class="mb-4">
        <label for="chassis_number" class="block text-sm font-medium text-gray-700">Chassis Number</label>
        <BaseInput type="text" id="chassis_number" v-model="formData.chassis_number"
          placeholder="Enter chassis number" />
      </div>

      <!-- Vehicle Class Field -->
      <div class="mb-4">
        <label for="vehicle_class" class="block text-sm font-medium text-gray-700">Vehicle Class</label>
        <select id="vehicle_class" v-model="formData.vehicle_class" required
          class="w-full p-2 mt-1 border border-gray-300 rounded-md">
          <option value="" disabled>Select Class</option>
          <option value="2w">Two-Wheeler</option>
          <option value="3w">Three-Wheeler</option>
          <option value="lmv">LMV</option>
          <option value="lmv-c">LMV Commercial</option>
          <option value="mcv">MCV</option>
          <option value="hcv">HCV</option>
          <option value="htv">HTV</option>
          <option value="hpmv">HPMV</option>
        </select>


      </div>

      <!-- Vehicle Type Field -->
      <div class="mb-4">
        <label for="vehicle_type" class="block text-sm font-medium text-gray-700">Vehicle Type</label>
        <select id="vehicle_type" v-model="formData.vehicle_type"
          class="w-full p-2 mt-1 border border-gray-300 rounded-md">
          <option value="">Select Vehicle Type</option>
          <option v-for="type in vehicleTypes" :key="type" :value="type">{{ type }}</option>
        </select>



      </div>

      <!-- Vehicle Category Field -->
      <div class="mb-4">
        <label for="vehicle_category" class="block text-sm font-medium text-gray-700">Vehicle Category</label>
        <select id="vehicle_category" v-model="formData.vehicle_category"
          class="w-full p-2 mt-1 border border-gray-300 rounded-md">
          <option value="">Select Vehicle Category</option>
          <option v-for="category in vehicleCategories" :key="category" :value="category">
            {{ category }}
          </option>

        </select>
      </div>

      <!-- Model Field -->
      <div class="mb-4">
        <label for="model" class="block text-sm font-medium text-gray-700">Model</label>
        <BaseInput type="text" id="model" v-model="formData.model" placeholder="Enter vehicle model" />
      </div>

      <!-- Manufacturer Field -->
      <div class="mb-4">
        <label for="manufacturer" class="block text-sm font-medium text-gray-700">Manufacturer</label>
        <BaseInput type="text" id="manufacturer" v-model="formData.manufacturer"
          placeholder="Enter manufacturer name" />
      </div>

      <!-- Fuel Type Field -->
      <div class="mb-4">
        <label for="fuel_type" class="block text-sm font-medium text-gray-700">Fuel Type</label>
        <select id="fuel_type" v-model="formData.fuel_type" class="w-full p-2 mt-1 border border-gray-300 rounded-md">
          <option value="">Select Fuel Type</option>
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
          <option value="Electric">Electric</option>
          <option value="CNG">CNG</option>
        </select>
      </div>
      <!-- Submit Button -->
      <div class="col-span-2 flex justify-center">
        <BaseButton type="submit">
          Register Vehicle
        </BaseButton>
      </div>
    </form>
  </div>
</template>

<script setup>
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'
import { ref, watch, getCurrentInstance, defineProps, defineEmits } from 'vue'
const { appContext } = getCurrentInstance()
const apiBase = appContext.config.globalProperties.$apiBase
const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})
const emit = defineEmits(['submitSuccess'])
const vehicleCategories = ref([]);
const vehicleTypes = ref([]);


const vehicleTypeMap = {
  '2w': ['2W'],
  '3w': ['3W'],
  'lmv': ['4W'],
  'lmv-c': ['4W'],
  'mcv': ['4W'],
  'hcv': ['4W'],
  'htv': ['4W'],
  'hpmv': ['4W'],
};

const vehicleCategoryMap = {
  '2W': ['Scooty', 'Bike'],
  '3W': ['Auto'],
  '4W': ['Car', 'Bus', 'Truck'],
};


const formData = ref({
  vehicle_number: '',
  registration_number: '',
  engine_number: '',
  vehicle_class: '',
  chassis_number: '',
  vehicle_type: '',
  vehicle_category: '',
  model: '',
  manufacturer: '',
  fuel_type: ''
});

const isLoading = ref(false)
const errors = ref([]);
const generalError = ref('');
const successMessage = ref('')

const submitVehicleForm = async () => {
  errors.value = [];
  generalError.value = '';
  successMessage.value = '';
  isLoading.value = true
  try {

    const res = await fetch(`${apiBase}/vehicle-info`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...formData.value, // Spread the form data
        hsrp_request_id: props.data?.hsrp_request_id // Add hsrp_request_id from props
      })
    });

    const result = await res.json();

    if (result.status) {
      successMessage.value = "Registration successful!";
      emit('submitSuccess', {
        status: true,
        data: result.data
      });
      formData.value = {};

    } else {
      generalError.value = result.message;


      if (result.errors) {
        errors.value = Object.values(result.errors);
      } else if (result.error) {
        errors.value = [result.error];
      }
    }
  } catch (err) {
    console.error('Error submitting registration form:', err.message);
  }
  finally {
    isLoading.value = false;
  }
};

watch(() => formData.value.vehicle_class, (newClass) => {
  vehicleTypes.value = vehicleTypeMap[newClass] || [];
  formData.value.vehicle_type = '';
  formData.value.vehicle_category = '';
  vehicleCategories.value = [];
});

watch(() => formData.value.vehicle_type, (newType) => {
  vehicleCategories.value = vehicleCategoryMap[newType] || [];
  if (!vehicleCategories.value.includes(formData.value.vehicle_category)) {
    formData.value.vehicle_category = '';
  }
});



</script>