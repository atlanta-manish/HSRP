<template>
  <DefaultLayout>
    <div class="flex flex-col px-4 sm:px-6 md:px-8 my-8">
      <div class="mt-16 flex items-center justify-center mb-24">
        <div
          class="bg-white p-6 sm:p-8 w-full max-w-md sm:max-w-xl rounded-2xl shadow-md border border-gray-200"
        >
          <!-- Header -->
          <div class="text-center mb-6">
            <div class="flex justify-center mb-2">
              <TruckIcon
                :class="[
                  isChecked
                    ? isServiceAvailable
                      ? 'text-green-800'
                      : 'text-red-500'
                    : '',
                  'w-10 h-10 text-gray-500',
                ]"
              />
            </div>
            <h1 class="text-xl sm:text-2xl font-semibold text-gray-800">
              Home Delivery Availability
            </h1>
            <p class="text-sm md:text-base text-gray-500 mt-1">
              Enter your pincode to check delivery at your location.
            </p>
          </div>

          <!-- Input and Button -->
          <div class="flex flex-col sm:flex-row gap-3">
            <div class="relative flex items-center grow">
              <MagnifyingGlassIcon
                class="w-5 h-5 text-gray-400 absolute left-3 top-3.5 pb-1"
              />
              <input
                @keydown.enter="fetchFitmentLocations"
                v-model="pincode"
                type="text"
                maxlength="6"
                placeholder="Enter Pincode"
                class="w-full pl-10 pr-4 py-2 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
            <button
              @click="fetchFitmentLocations"
              class="bg-gray-700 hover:bg-gray-800 text-white font-medium px-5 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed self-center"
              :disabled="disableBtn"
            >
              Check
            </button>
          </div>

          <!-- Results -->
          <div class="mt-4">
            <!-- Found -->
            <div
              v-if="!!locationAvailabiilityMessage"
              class="flex flex-col items-center"
            >
              <p
                v-if="!!locationAvailabiilityMessage"
                class="m-auto text-sm md:text-base"
                :class="isServiceAvailable ? 'text-green-800' : 'text-red-500'"
              >
                {{ locationAvailabiilityMessage }}
              </p>
              <div>
                <button
                  v-if="isServiceAvailable"
                  @click="redirect"
                  class="bg-green-700 hover:bg-green-800 text-white font-medium px-5 py-2 rounded-lg transition mt-3"
                >
                  Book Now
                </button>
              </div>
            </div>

            <!-- Not Found -->
            <p
              v-else-if="message"
              class="text-red-500 text-sm italic flex items-start justify-center text-center mt-5 gap-1"
            >
              <ExclamationCircleIcon class="w-5 h-5 mb-2 text-red-400" />
              <span>{{ message }}</span>
            </p>

            <div v-if="!isChecked && !message" class="my-3.5">
              <br />
            </div>

            <GlobalLoader v-if="loading" />
          </div>

          <!-- Footer Badge -->
          <div
            class="mt-6 text-center text-sm text-gray-400 border-t border-gray-100 pt-4"
          >
            Fast and secure delivery | Trusted by 10k+ customers
          </div>
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup>
import DefaultLayout from "@/layout/DefaultLayout.vue";
import { ref } from "vue";
import { API_BASE_URL } from "@/config/api";
import { useRouter } from "vue-router";
import GlobalLoader from "@/components/GlobalLoader.vue";

import {
  TruckIcon,
  MagnifyingGlassIcon,
  ExclamationCircleIcon,
} from "@heroicons/vue/24/outline";

const router = useRouter();
const pincode = ref("");
const locationAvailabiilityMessage = ref("");
const message = ref("");
const loading = ref(false);
const isServiceAvailable = ref(false);
const isChecked = ref(false);
const disableBtn = ref(false);

const messages = {
  DELIVERY_AVAILABLE: "HSRP service is available in your area.",
  DELIVERY_UNAVAILABLE: "HSRP service is currently unavailable in your area.",
  INVALID_PINCODE: "Please enter a valid 6-digit pincode.",
  ERROR_MESSAGE: "Something went wrong. Please try again.",
};

const redirect = () => {
  router.push("/book-hsrp");
};

const fetchFitmentLocations = async () => {
  disableBtn.value = true;
  setTimeout(() => {
    disableBtn.value = false;
  }, 2000);
  message.value = "";
  locationAvailabiilityMessage.value = "";

  if (!pincode.value || pincode.value.length !== 6) {
    isChecked.value = false;
    message.value = messages.INVALID_PINCODE;
    return;
  }

  loading.value = true;
  try {
    const response = await fetch(`${API_BASE_URL}/get-fitment-location`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ pincode: pincode.value }),
    });

    const result = await response.json();
    // console.log(result, "responsed data");
    isChecked.value = true;

    if (result.data.exist) {
      locationAvailabiilityMessage.value = messages.DELIVERY_AVAILABLE;

      isServiceAvailable.value = true;
    } else {
      locationAvailabiilityMessage.value = messages.DELIVERY_UNAVAILABLE;
      isServiceAvailable.value = false;
    }
  } catch (error) {
    message.value = messages.ERROR_MESSAGE;
    console.error(error);
  } finally {
    loading.value = false;
  }
};
</script>
