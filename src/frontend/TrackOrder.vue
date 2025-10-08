<template>
  <DefaultLayout>
    <ErrorAlert :errors="errors" />
    <section class="min-h-screen py-12 px-4">
      <div class="max-w-3xl mt-20 mx-auto bg-white backdrop-blur-md  p-8 rounded-2xl">
        <h2 class="text-3xl font-bold text-gray-800 mb-6 text-center">
          Track Your HSRP Order
        </h2>

        <!-- Input Fields -->
        <div class="grid grid-cols-1 sm:grid-cols-1 gap-6 mb-6">
          <div>
            <label class="block text-sm font-semibold mb-2 text-gray-700 dark:text-white">Mobile Number</label>
            <BaseInput v-model="mobile" type="number" placeholder="Enter Registered Mobile Number" @input="enforceMaxDigits"
            />
          </div>
          <div class="flex flex-col items-end">
            <label class="block w-full text-sm font-semibold mb-2 text-gray-700 dark:text-white">Order ID</label>
            <BaseInput v-model="query" type="text" placeholder="Enter Order ID" class="w-full" />
            <button
              class="text-sm text-blue-500 hover:text-blue-700 underline underline-offset-2 transition duration-200 ease-in-out" @click="forgotOrderId">
              Forgot Order ID?
            </button>

          </div>

        </div>

        <!-- Button -->
        <div class="flex justify-center">
          <BaseButton @click="trackOrder" :disabled="loading || !query || !mobile">
            {{ loading ? 'Tracking...' : 'Track Order' }}
          </BaseButton>
        </div>
        <div v-if="error" class="mt-4 text-red-600 text-center">{{ error }}</div>

        <!-- Tracking UI -->
        <div v-if="result" class="mt-10">
          <h3 class="text-2xl font-semibold text-black dark:text-green-400 mb-4 text-center">Order Progress</h3>


          <div class="flex flex-col items-center justify-center mt-6">
            <div class="flex items-center gap-3">

              <span class="inline-block w-3 h-3 rounded-full" :class="{
                'bg-yellow-400': result == 7,
                'bg-green-400': result == 8,
                'bg-purple-500': result == 9,
                'bg-red-400': result == 10,
                'bg-blue-500': result == 11 || result == 12
              }">
              </span>


              <div class="flex flex-col items-start space-y-1">
                <span class="text-xl font-semibold" :class="{
                  'text-yellow-700': result == 7,
                  'text-green-700': result == 8,
                  'text-purple-700': result == 9,
                  'text-red-700': result == 10,
                  'text-blue-700': result == 11 || result == 12
                }">
                  {{ statusMap[result] || 'Unknown Status' }}
                </span>



              </div>
            </div>

          </div>


        </div>
      </div>
    </section>
  </DefaultLayout>
</template>

<script setup>
import DefaultLayout from '@/layout/DefaultLayout.vue'
import { ref } from 'vue'
import { API_BASE_URL } from "@/config/api"
import BaseInput from '@/components/BaseInput.vue';
import BaseButton from '@/components/BaseButton.vue';

import { useToast } from 'vue-toast-notification';
import { useFetchData } from '@/composables/useFetchData';
const toast = useToast();
const query = ref('')
const mobile = ref('')
const loading = ref(false)
const error = ref('')
const result = ref(null)



const statusMap = {
  '7': 'Your HSRP order is currently in progress and will be fitted shortly.',
  '8': 'Your HSRP order has been successfully completed. Thank you!',
  '9': 'Your HSRP fitting has been rescheduled. Please check your updated schedule.',
  '10': 'Your HSRP order has been cancelled. For assistance, please contact support.',
  '11': 'Your HSRP plate has been dispatched to your fitment center.',
  '12': 'Your HSRP order is ready for printing and will be processed shortly.',
};

const statusArray = Object.entries(statusMap)
const isLoading = ref(false)
const errors = ref([]);
const successMessage = ref('')

const steps = [
  'Registered',
  'Payment Complete',
  'Plate Assigned',
  'Dispatched',
  'Fitted',
  'Completed',
  'Print Initialised'
]
const activeStep = ref(0)

const enforceMaxDigits = (e) => {
  const value = e.target.value;
  e.target.value = value.replace(/\D/g, '').slice(0, 10);
};

const forgotOrderId = async () => {
    const confirmed =confirm("Send Order ID via SMS if number matches registered one?");
    if(confirmed){
         if(mobile.value =="" || mobile.value.length != 10){
            toast.error("Please enter valid mobile number");
         }
         else{
            const res = await fetch(`${API_BASE_URL}/forgot-order-id`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                mobile: mobile.value,
              }),
            });
            const data = await res.json();
            console.log(data,"data recieved");
            if (data.status) {
              toast.success("Order ID sent successfully");
            } else {
              toast.error("Failed to send Order ID");
            }
         }
    }
}

const trackOrder = async () => {
  loading.value = true;
  isLoading.value = true;
  error.value = '';
  result.value = null;
  activeStep.value = 0;

  try {
    const res = await fetch(`${API_BASE_URL}/track-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: query.value,
        mobile: mobile.value,
      }),
    });

    const data = await res.json();

    if (data.status) {
      result.value = data.data;




      if (result.value) {
        const statusKey = result.value.toString();
        result.value = statusKey || 0;
      }
      const stepIndex = steps.findIndex(step => step === data.data.status);
      activeStep.value = stepIndex !== -1 ? stepIndex : 0;
    } else {
      throw new Error(data.message || 'Unable to track order.');
    }
  } catch (err) {
    error.value = err.message || 'Failed to fetch order status.';
  } finally {
    loading.value = false;
    isLoading.value = false;
  }
}
</script>
