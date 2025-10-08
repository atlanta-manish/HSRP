<template>
  <div class="max-w-4xl mx-auto">

    <h2 class="text-2xl font-semibold text-center text-gray-600 mb-6">Please fill Your Details</h2>

    <ErrorAlert :errors="errors" />


    <!-- <GlobalLoader v-if="isLoading" message="Processing..." /> -->

    <form @submit.prevent="submitRegistrationForm" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Name Field -->
      <div class="mb-4">
        <label for="name" class="block text-sm font-medium text-gray-700">Name</label>
        <BaseInput type="text" id="name" v-model="formData.name" placeholder="Enter full name" />
      </div>

      <!-- Email Field -->
      <div class="mb-4">
        <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
        <BaseInput type="email" id="email" v-model="formData.email" placeholder="Enter email" />
      </div>

      <!-- Phone Field -->
      <div class="mb-4">
        <label for="phone" class="block text-sm font-medium text-gray-700">Phone</label>
        <BaseInput type="text" id="phone" v-model="formData.phone" placeholder="Enter phone number" />
      </div>

     

      <!-- Pincode Field -->
      <div class="mb-4">
        <label for="pincode" class="block text-sm font-medium text-gray-700">Pincode</label>
        <BaseInput type="text" id="pincode" v-model="formData.pincode" placeholder="Enter pincode" />
      </div>

      <!-- Plate Type -->
      <div class="mb-4 col-span-2">
        <label for="plate_type" class="block text-sm font-medium text-gray-700">Plate Type</label>
        <select id="plate_type" v-model="formData.plate_type" class="w-full p-2 mt-1 border border-gray-300 rounded-md">
          <option value="">Select Plate Type</option>
          <option value="both">Both Side</option>
          <option value="front">Front Side</option>
          <option value="back">Back Side</option>
          <option value="color_sticker">Color Sticker</option>
        </select>
      </div>

      <!-- Reason Dropdown - hidden for color_sticker -->
      <div class="mb-4 col-span-2" v-if="formData.plate_type !== 'color_sticker'">
        <label for="reason" class="block text-sm font-medium text-gray-700">Reason for Booking</label>
        <select id="reason" v-model="formData.reason" class="w-full p-2 mt-1 border border-gray-300 rounded-md">
          <option value="">Select Reason</option>
          <option value="damaged">Old Plate is damaged or broken</option>
          <option value="loss">Old Plate is lost or stolen</option>
          <option v-if="formData.plate_type == 'both'" value="conversion">Conversion from old number plate to HSRP
          </option>
        </select>
      </div>

      <!-- File Uploads -->
      <!-- Only for non-color_sticker -->

      <div v-if="formData.plate_type !== 'color_sticker'" class="mt-4 space-y-4">
        <!-- damaged -->
        <div v-if="formData.reason === 'damaged'" class="space-y-2">
          <label class="block text-sm font-medium text-gray-700">{{ formData.plate_type=="both"?'Upload images of damaged plates':'Upload image of damaged plate' }}</label>

          <div class="flex flex-col gap-1">
            <div>
              <span v-if="formData.plate_type === 'both'" class="text-xs text-gray-600 block mb-1 font-bold">Front</span>
              <BaseInput type="file" @change="handleFileUpload($event, 'document1')" accept="image/*" />
              <img v-if="formData.previews.document1 && isImage(formData.previews.document1)"
                :src="formData.previews.document1" class="w-32 h-32 object-cover rounded border mt-2" />
            </div>

            <div v-if="formData.plate_type === 'both'">
              <span class="text-xs text-gray-600 block mb-1 font-bold">Back</span>
              <BaseInput type="file" @change="handleFileUpload($event, 'document2')" accept="image/*" />
              <img v-if="formData.previews.document2 && isImage(formData.previews.document2)"
                :src="formData.previews.document2" class="w-32 h-32 object-cover rounded border mt-2" />
            </div>
          </div>
        </div>

        <!-- lost -->
        <div v-if="formData.reason === 'loss'" class="space-y-2">
          <label class="block text-sm font-medium text-gray-700">Upload FIR copy image</label>
          <div class="flex items-center space-x-4">
            <BaseInput type="file" @change="handleFileUpload($event, 'document1')" accept="image/*" />
            <img v-if="formData.previews.document1 && isImage(formData.previews.document1)"
              :src="formData.previews.document1" class="w-32 h-32 object-cover rounded border" />
          </div>
        </div>

        <!-- conversion -->
        <div v-if="formData.reason === 'conversion'" class="space-y-2">
          <label class="block text-sm font-medium text-gray-700">{{ formData.plate_type=="both"?'Upload images of old number plate':'Upload image of old number plate' }}</label>

          <div class="flex flex-col gap-1">
            <div>
              <span v-if="formData.plate_type === 'both'" class="text-xs text-gray-600 block mb-1 font-bold">Front</span>
              <BaseInput type="file" @change="handleFileUpload($event, 'document1')" accept="image/*" />
              <img v-if="formData.previews.document1 && isImage(formData.previews.document1)"
                :src="formData.previews.document1" class="w-32 h-32 object-cover rounded border mt-2" />
            </div>

            <div v-if="formData.plate_type === 'both'">
              <span class="text-xs text-gray-600 block mb-1 font-bold">Back</span>
              <BaseInput type="file" @change="handleFileUpload($event, 'document2')" accept="image/*" />
              <img v-if="formData.previews.document2 && isImage(formData.previews.document2)"
                :src="formData.previews.document2" class="w-32 h-32 object-cover rounded border mt-2" />
            </div>
          </div>
        </div>
      </div>





      <!-- Address Field -->
      <div class="mb-4 col-span-2">
        <label for="address" class="block text-sm font-medium text-gray-700">Current Address</label>
        <BaseInput type="text" id="address" v-model="formData.address" placeholder="Enter address" />
      </div>

      <!-- Landmark Field -->
      <div class="mb-4 col-span-2">
        <label for="landmark" class="block text-sm font-medium text-gray-700">Landmark</label>
        <BaseInput type="text" id="landmark" v-model="formData.landmark" placeholder="Enter landmark" />
      </div>

      <div class="col-span-2 flex justify-center">
        <BaseButton type="submit">
          Register
        </BaseButton>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { API_BASE_URL } from "@/config/api";
import { useToast } from 'vue-toast-notification';
import BaseButton from '@/components/BaseButton.vue';
import BaseInput from '@/components/BaseInput.vue';
const apiBase = API_BASE_URL;
const emit = defineEmits(['cityChanged', 'stateChanged','pincodeChanged']);
const toast = useToast();

// All form data
const formData = ref({
  name: '',
  email: '',
  phone: '',
  state_id: '',
  city_id: '',
  address: '',
  pincode: '',
  landmark: '',
  plate_type: '',
  reason: '',
  previews: {
    document1: null,
    document2: null
  }
});
const isLoading = ref(false)
const errors = ref([]);
const generalError = ref('');
const successMessage = ref('')
const states = ref([]);
const cities = ref([]);

onMounted(() => {
  fetchStates();
});
const handleFileUpload = (event, field) => {
  const file = event.target.files[0];
  if (file) {
    formData.value[field] = file;
    formData.value.previews[field] = URL.createObjectURL(file);
  }
};
const fetchStates = async () => {
  try {
    isLoading.value = true
    const res = await fetch(`${apiBase}/get-states`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ country_id: 101 })
    });

    const result = await res.json();
    if (result.status) {
      states.value = result.data;
    } else {
      throw new Error(result.message);
    }
  } catch (err) {
    console.error('Error fetching states:', err.message);
  }
  finally {
    isLoading.value = false
  }
};
const isImage = (fileUrl) => {
  return /\.(jpe?g|png|gif|webp|bmp|svg)$/i.test(fileUrl);
}

const fetchCities = async () => {
  if (!formData.value.state_id) return;

  try {
    isLoading.value = true
    const res = await fetch(`${API_BASE_URL}/get-cities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state_id: formData.value.state_id })
    });

    const result = await res.json();
    if (result.status) {
      cities.value = result.data;
    } else {
      throw new Error(result.message);
    }
  } catch (err) {
    console.error('Error fetching cities:', err.message);
  }
  finally {
    isLoading.value = false
  }
};

const submitRegistrationForm = async () => {
  errors.value = [];
  generalError.value = '';
  successMessage.value = '';
  isLoading.value = true;

  const form = new FormData();

  // Append all required fields
  form.append('name', formData.value.name || '');
  form.append('email', formData.value.email || '');
  form.append('phone', formData.value.phone || '');
  form.append('state_id', formData.value.state_id || '');
  form.append('city_id', formData.value.city_id || '');
  form.append('address', formData.value.address || '');
  form.append('pincode', formData.value.pincode || '');
  form.append('landmark', formData.value.landmark || '');
  form.append('plate_type', formData.value.plate_type || '');
  form.append('reason', formData.value.reason || '');

  // Append documents if they exist
  // Conditionally append 'reason' only if not 'color_sticker'
  if (formData.value.plate_type !== 'color_sticker') {
    form.append('reason', formData.value.reason || '');

    // Conditionally append documents
    const reason = formData.value.reason;
    const plateType = formData.value.plate_type;

    if (['damaged', 'loss', 'conversion'].includes(reason)) {
      // For 'front' or 'back', only document1 is used
      if (plateType === 'front' || plateType === 'back') {
        if (formData.value.document1) {
          form.append('document1', formData.value.document1);
        }
      }

      // For 'both', document2 is used only if reason is 'damaged'
      if (plateType === 'both') {
        if (formData.value.document1) {
          form.append('document1', formData.value.document1);
        }

        if (['damaged', 'conversion'].includes(reason) && formData.value.document2) {
          form.append('document2', formData.value.document2);
        }
      }

    }
  }


  try {
    const res = await fetch(`${apiBase}/hsrp-request`, {
      method: 'POST',
      body: form, // Important: no headers here!
    });

    const result = await res.json();

    if (result.status) {
      const { hsrp_request_id, step } = result.data;

      successMessage.value = `HSRP request successfully submitted! ID: ${hsrp_request_id}, Step: ${step}`;
      emit('submitSuccess', result);
      formData.value = {}; // Reset form
    } else {
      generalError.value = result.message || 'An unknown error occurred.';
      errors.value = result.errors ? Object.values(result.errors) : [result.error || ''];
      toast.error(result.message || 'An unknown error occurred.');
    }

  } catch (err) {
    console.error('Error submitting form:', err.message);
    generalError.value = 'Submission failed. Please try again.';
    toast.error('Submission failed. Please try again.');
  } finally {
    isLoading.value = false;
  }
};



watch(() => formData.value.city_id, (newVal) => {

  emit('cityChanged', newVal);
});

watch(() => formData.value.state_id, (newVal) => {

  emit('stateChanged', newVal);
});


watch(() => formData.value.plate_type, (newVal) => {
  formData.value.reason = '';
});

watch(() => formData.value.pincode, (newVal) => {
  emit('pincodeChanged', newVal);
});

</script>
