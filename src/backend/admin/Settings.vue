<template>
  <AdminLayout>
    <div
      class="max-w-5xl mx-auto p-0 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden"
    >
      <!-- Header Section -->

      <!-- Header -->
      <div
        class="px-8 py-6 bg-gradient-to-r from-gray-50 via-white to-gray-50 border-b border-gray-100"
      >
        <h1 class="text-2xl font-extrabold text-gray-800 flex items-center">
          <svg
            class="w-6 h-6 mr-3 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <!-- icon path -->
          </svg>
          Application Settings
        </h1>
        <p class="text-sm text-gray-500 mt-1">
          Configure system-wide and user-specific preferences
        </p>
      </div>

      <!-- Navigation Tabs -->
      <div class="bg-gray-50 border-b border-gray-200">
        <nav class="flex" aria-label="Tabs">
          <button
            @click="activeTab = 'system'"
            :class="[
              'group relative min-w-0 flex-1 overflow-hidden bg-white py-4 px-6 text-center text-sm font-medium transition-all duration-200',
              activeTab === 'system'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50',
            ]"
            type="button"
          >
            <svg
              class="w-5 h-5 mx-auto mb-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
              ></path>
            </svg>
            System Settings
          </button>
          <button
            @click="activeTab = 'user'"
            :class="[
              'group relative min-w-0 flex-1 overflow-hidden bg-white py-4 px-6 text-center text-sm font-medium transition-all duration-200',
              activeTab === 'user'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50',
            ]"
            type="button"
          >
            <svg
              class="w-5 h-5 mx-auto mb-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              ></path>
            </svg>
            User Settings
          </button>
        </nav>
      </div>

      <!-- System Settings Form -->
      <form
        v-if="activeTab === 'system'"
        @submit.prevent="saveSettings"
        class="p-6 bg-white space-y-6"
        autocomplete="off"
      >
        <!-- System Configuration Section -->
        <div class="rounded-lg p-1">
          <h3 class="text-lg font-semibold mb-4 flex items-center">
            System Configuration
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <!-- Maintenance Mode -->
            <div class="bg-white rounded-lg p-1">
              <label
                for="maintenance_mode"
                class="block text-sm font-semibold text-gray-900 mb-2"
              >
                <span class="flex items-center"> Maintenance Mode </span>
              </label>
              <select
                v-model="settings.maintenance"
                id="maintenance_mode"
                class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-colors"
              >
                <option value="No">Disabled</option>
                <option value="Yes">Enabled</option>
              </select>
              <p class="mt-2 text-xs text-gray-600">
                Controls portal accessibility for maintenance
              </p>
            </div>

            <!-- Payment Mode -->
            <div class="bg-white rounded-lg p-1">
              <label
                for="payment_mode"
                class="block text-sm font-semibold text-gray-900 mb-2"
              >
                <span class="flex items-center"> Payment Gateway </span>
              </label>
              <select
                v-model="settings.payment_mode"
                id="payment_mode"
                class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-colors"
              >
                <option value="upi">UPI Only</option>
                <option value="all">Razorpay (All Methods)</option>
                <option value="offline">Offline Payments</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Contact Information Section -->
        <div class="rounded-xl p-1">
          <h3
            class="text-lg font-semibold text-gray-900 mb-4 flex items-center"
          >
            Contact Information
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <!-- Phone -->
            <div class="bg-white rounded-lg p-1">
              <label
                for="phone"
                class="block text-sm font-semibold text-gray-900 mb-2"
                >Support Phone</label
              >
              <input
                type="text"
                id="phone"
                v-model="settings.phone"
                placeholder="+91 98765 43210"
                class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>

            <!-- Email -->
            <div class="bg-white rounded-lg p-1">
              <label
                for="email"
                class="block text-sm font-semibold text-gray-900 mb-2"
                >Support Email</label
              >
              <input
                type="email"
                id="email"
                v-model="settings.email"
                placeholder="support@company.com"
                class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <!-- Address -->
          <div class="bg-white rounded-lg p-1 mb-5">
            <label
              for="address"
              class="block text-sm font-semibold text-gray-900 mb-2"
              >Office Address</label
            >
            <textarea
              id="address"
              rows="3"
              v-model="settings.address"
              placeholder="Enter complete office address with city and postal code"
              class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
            ></textarea>
          </div>

          <!-- Working Hours -->
          <div class="bg-white rounded-lg p-1">
            <label
              for="working_hours"
              class="block text-sm font-semibold text-gray-900 mb-2"
              >Working Hours</label
            >
            <input
              type="text"
              id="working_hours"
              v-model="settings.working_hours"
              placeholder="Monday to Saturday, 10:00 AM - 6:00 PM"
              class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <!-- Business Rules Section -->
        <div class="bg-amber-50 rounded-xl p-1">
          <h3
            class="text-lg font-semibold text-gray-900 mb-4 flex items-center"
          >
            Business Rules
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <!-- Max Reschedule Attempts -->
            <div class="bg-white rounded-lg p-1">
              <label
                for="max_reschedule_attempts"
                class="block text-sm font-semibold text-gray-900 mb-2"
              >
                Max Reschedule Attempts
              </label>
              <input
                type="number"
                min="1"
                max="10"
                id="max_reschedule_attempts"
                v-model="settings.max_reschedule_attempts"
                placeholder="3"
                class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
              <p class="mt-1 text-xs text-gray-600">
                Number of times users can reschedule
              </p>
            </div>

            <!-- Recharge Wallet Options -->
            <div class="bg-white rounded-lg p-1">
              <label
                for="recharge_amount"
                class="block text-sm font-semibold text-gray-900 mb-2"
              >
                Wallet Recharge Options
              </label>
              <div>
                <div class="flex items-center space-x-2 mb-2">
                  <input
                    type="number"
                    v-model="newAmount"
                    class="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter amount"
                  />
                  <button
                    @click="addAmount"
                    type="button"
                    class="px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Add
                  </button>
                </div>

                <!-- Display added amounts -->
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="(amount, index) in settings.recharge_amount"
                    :key="index"
                    class="inline-flex items-center px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full"
                  >
                    ₹ {{ amount }}
                    <button
                      @click="removeAmount(index)"
                      class="ml-2 text-blue-500 hover:text-red-600 font-bold"
                      type="button"
                    >
                      &times;
                    </button>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Alert Limit Settings -->
        <div class="rounded-xl p-1">
          <h3
            class="text-lg font-semibold text-gray-900 mb-4 flex items-center"
          >
            Alert Settings
          </h3>

          <!-- Factory Alert Limit -->
          <div class="mb-6 bg-white rounded-lg p-1">
            <h4 class="text-md font-semibold text-gray-800 mb-3">
              Factory Alert Limit
            </h4>
            <div class="flex items-center">
              <input
                type="number"
                min="0"
                v-model.number="settings.factory_alert_limit"
                class="w-32 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Enter limit"
              />
              <span class="ml-3 text-sm text-gray-600">alerts per day</span>
            </div>
            <p class="mt-2 text-xs text-gray-500">
              Maximum number of alerts that can be sent from the factory per day
            </p>
          </div>

          <!-- State-wise Alert Limits -->
          <div class="bg-white rounded-lg p-1">
            <!-- Add New State Limit -->
            <div
              v-if="states.length > 0"
              class="flex items-center space-x-3 mb-4 p-1 g-gray-50 rounded-lg"
            >
              <div class="flex-1">
                <div
                  v-if="newAlertLimit && newAlertLimit.state_id !== undefined"
                >
                  <label class="block text-xs font-medium text-gray-700 mb-1"
                    >State</label
                  >
                  <select
                    v-model="newAlertLimit.state_id"
                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option
                      v-for="state in states"
                      :key="state.id"
                      :value="state.id"
                    >
                      {{ state.name }}
                    </option>
                  </select>
                </div>
              </div>
              <div class="flex-1">
                <div v-if="newAlertLimit && newAlertLimit.limit !== undefined">
                  <label class="block text-xs font-medium text-gray-700 mb-1"
                    >Limit</label
                  >
                  <input
                    type="number"
                    min="0"
                    v-model.number="newAlertLimit.limit"
                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter limit"
                  />
                </div>
              </div>
              <button
                type="button"
                @click="addAlertLimit"
                class="self-end mb-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Add
              </button>
            </div>

            <!-- Existing State Limits -->
            <div
              v-if="Object.keys(settings.alert_limits).length > 0"
              class="space-y-3 mt-4"
            >
              <div
                v-for="(limit, stateId) in settings.alert_limits"
                :key="stateId"
                class="flex items-center justify-between p-1 bg-white"
              >
                <div class="flex-1">
                  <span class="font-medium text-gray-900">
                    {{
                      states.find((s) => s.id == stateId)?.name ||
                      "Unknown State"
                    }}
                  </span>
                </div>
                <div class="flex items-center space-x-4">
                  <span class="text-sm text-gray-600"
                    >{{ limit }} alerts/day</span
                  >
                  <button
                    type="button"
                    @click="removeAlertLimit(stateId)"
                    class="text-red-600 hover:text-red-800 focus:outline-none"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      ></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div v-else class="text-center py-4 text-gray-500 text-sm">
              No state-specific alert limits set. Add one using the button
              above.
            </div>
          </div>
        </div>

        <!-- Submit Button -->
        <div class="flex justify-end pt-4 border-t border-gray-200">
          <button
            type="submit"
            class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-200 flex items-center"
            :disabled="isLoading"
          >
            <span v-if="isLoading" class="animate-spin mr-2">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                ></path>
              </svg>
            </span>
            <svg
              v-else
              class="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
            {{ isLoading ? "Saving Changes..." : "Save Settings" }}
          </button>
        </div>
      </form>

      <!-- Success Message -->
      <transition name="fade">
        <div
          v-if="saveSuccess"
          class="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-6 py-4 shadow-lg"
        >
          <div class="flex-shrink-0">
            <svg
              class="w-5 h-5 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
          </div>
          <div>
            <p class="text-sm font-semibold text-green-800">
              Settings Saved Successfully!
            </p>
            <p class="text-xs text-green-600">All changes have been applied</p>
          </div>
        </div>
      </transition>
    </div>
  </AdminLayout>
</template>

<script>
import { ref, onMounted, getCurrentInstance } from "vue";
import AdminLayout from "@/layout/AdminLayout.vue";
import { useFetchData } from "@/composables/useFetchData";

export default {
  components: {
    AdminLayout,
  },
  setup() {
    const { proxy } = getCurrentInstance();
    const apiBase = proxy.$apiBase;
    const newAmount = ref(null);

    const states = ref([]);
    const newAlertLimit = ref({
      state_id: "",
      limit: "",
    });

    const settings = ref({
      maintenance: "No",
      payment_mode: "upi",
      phone: "",
      email: "",
      address: "",
      working_hours: "",
      max_reschedule_attempts: 3,
      recharge_amount: [],
      alert_limits: {},
      factory_alert_limit: 0,
    });
    const activeTab = ref("system");
    const saveSuccess = ref(false);
    const isLoading = ref(false);

    const addAmount = () => {
      const val = newAmount.value;
      // console.log("val", val);
      if (!val || val < 0) {
        proxy.$toast.error("Please enter a valid amount");
        return;
      }
      settings.value.recharge_amount.push(val);
      newAmount.value = null;
    };
    const removeAmount = (index) => {
      settings.value.recharge_amount.splice(index, 1);
    };

    const { data, message, fetchData } = useFetchData(
      `${apiBase}/admin/save-settings`
    );

    const saveSettings = async () => {
      isLoading.value = true;
      try {
        await fetchData({
          method: "POST",
          body: settings.value,
        });

        if (data.value?.status) {
          saveSuccess.value = true;
          setTimeout(() => (saveSuccess.value = false), 3000);
        } else {
          throw new Error(message.value || "Failed to save settings");
        }
      } catch (error) {
        console.error("Error saving settings:", error);
        proxy.$toast.error(`Error saving settings: ${error.message}`);
      } finally {
        isLoading.value = false;
      }
    };

    const fetchStates = async () => {
      try {
        const { data: statesData, fetchData: fetchStatesData } = useFetchData(
          `${apiBase}/get-states`
        );
        await fetchStatesData({ method: "POST" });

        const rawStates = statesData.value?.data;
        if (statesData.value?.status && Array.isArray(rawStates)) {
          states.value = rawStates.map(({ id, name }) => ({
            id: id.toString(), // Ensure ID is a string for consistent comparison
            name: name,
          }));

          // Only set default state if we don't have one already
          if (states.value.length > 0 && !newAlertLimit.value.state_id) {
            newAlertLimit.value.state_id = states.value[0].id;
            // console.log(newAlertLimit, "newAlertLimit");
          }

          return true;
        } else {
          console.error("Invalid state response format or status is false");
          proxy.$toast.error("Failed to load states: Invalid response format");
          return false;
        }
      } catch (error) {
        console.error("Error fetching states:", error);
        proxy.$toast.error("Failed to load states");
        return false;
      }
    };

    const fetchSettings = async () => {
      isLoading.value = true;
      try {
        // First ensure states are loaded
        const statesLoaded = await fetchStates();
        if (!statesLoaded) {
          throw new Error("Failed to load states");
        }

        // Then fetch settings
        const { data: settingsData, fetchData: fetchSettingsData } =
          useFetchData(`${apiBase}/admin/get-settings`);
        await fetchSettingsData({ method: "POST" });

        console.log(settingsData.value, "settingsData");

        if (settingsData.value?.status && settingsData.value.data) {
          // Initialize with default values first
          const mergedSettings = {
            ...settings.value,
            ...settingsData.value.data,
            alert_limits: {},
          };

          // Safely handle alert_limits from the server
          if (
            settingsData.value.data.alert_limits &&
            typeof settingsData.value.data.alert_limits === "object"
          ) {
            // Convert all state IDs to strings for consistency
            Object.entries(settingsData.value.data.alert_limits).forEach(
              ([stateId, limit]) => {
                mergedSettings.alert_limits[stateId.toString()] = limit;
              }
            );
          }

          // Handle recharge amount if needed
          if (
            mergedSettings.recharge_amount &&
            typeof mergedSettings.recharge_amount === "object" &&
            !Array.isArray(mergedSettings.recharge_amount)
          ) {
            mergedSettings.recharge_amount = Object.values(
              mergedSettings.recharge_amount
            );
          }

          settings.value = mergedSettings;
        }
      } catch (error) {
        console.error("Error fetching settings:", error);
        proxy.$toast.error(`Error fetching settings: ${error.message}`);
      } finally {
        isLoading.value = false;
      }
    };

    const addAlertLimit = () => {
      if (!newAlertLimit.value.state_id || newAlertLimit.value.limit === "") {
        proxy.$toast.error("Please select a state and enter a limit");
        return;
      }

      const limit = parseInt(newAlertLimit.value.limit, 10);
      if (isNaN(limit) || limit < 0) {
        proxy.$toast.error(
          "Please enter a valid positive number for the limit"
        );
        return;
      }

      // Ensure state_id is a string for consistency
      const stateId = newAlertLimit.value.state_id.toString();

      // Create a new object to trigger Vue's reactivity
      const updatedLimits = { ...settings.value.alert_limits };
      updatedLimits[stateId] = limit;
      settings.value.alert_limits = updatedLimits;

      // Reset the form
      newAlertLimit.value.limit = "";
      if (states.value.length > 0) {
        newAlertLimit.value.state_id = states.value[0].id;
      }

      proxy.$toast.success("Alert limit added successfully");
    };

    const removeAlertLimit = (stateId) => {
      // Ensure stateId is a string for consistency
      const stateIdStr = stateId.toString();

      // Create a new object to trigger Vue's reactivity
      const updatedLimits = { ...settings.value.alert_limits };
      delete updatedLimits[stateIdStr];
      settings.value.alert_limits = updatedLimits;

      proxy.$toast.success("Alert limit removed");
    };

    onMounted(() => {
      fetchSettings();
    });

    return {
      settings,
      activeTab,
      saveSuccess,
      isLoading,
      states,
      saveSettings,
      addAlertLimit,
      removeAlertLimit,
      fetchSettings,
      newAlertLimit,
      fetchStates,
      addAmount,
      removeAmount,
      newAmount,
    };
  },
};
</script>
