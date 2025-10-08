<template>
  <div class="p-6 max-w-4xl mx-auto bg-white border border-gray-100 rounded-lg">
    <h2 class="text-2xl font-bold text-gray-700 mb-8 text-center tracking-wide">
      Manage Active States
    </h2>

    <GlobalLoader v-if="isLoading" message="Loading..." />

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 rounded-md">
      <!-- Inactive States -->
      <div class="shadow-lg p-4 rounded-md bg-gray-50">
        <h3 class="text-lg font-semibold text-gray-600 mb-3 flex items-center">
          <span
            class="inline-block w-2 h-2 bg-red-400 rounded-full mr-2"
          ></span>
          Non Serviceable States
        </h3>
        <ul class="h-80 overflow-auto divide-y divide-gray-200">
          <li
            v-for="state in inactiveStates"
            :key="state.id"
            class="flex items-center px-4 py-2 hover:bg-blue-50 transition-colors cursor-pointer rounded group"
            @click="moveToActive(state)"
          >
            <span class="flex-1">{{ state.name }}</span>
            <span
              class="ml-2 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
            </span>
          </li>
        </ul>
      </div>

      <!-- Active States -->
      <div class="shadow-lg p-4 rounded-md bg-gray-50">
        <h3 class="text-lg font-semibold text-gray-700 mb-3 flex items-center">
          <span
            class="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"
          ></span>
          Serviceable States
        </h3>
        <ul class="h-80 overflow-auto divide-y divide-blue-100">
          <li
            v-for="state in activeStates"
            :key="state.id"
            class="flex items-center px-4 py-2 hover:bg-blue-100 transition-colors cursor-pointer rounded group"
            @click="moveToInactive(state)"
          >
            <span class="flex-1">{{ state.name }}</span>
            <span
              class="ml-2 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M19 12H5M12 19l-7-7 7-7"
                />
              </svg>
            </span>
          </li>
        </ul>
      </div>
    </div>

    <div class="mt-8 text-center">
      <button
        class="bg-blue-600 text-white font-semibold py-2 px-8 rounded-md shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-800 hover:scale-[1.05]"
        @click="showConfirmModal = true"
        :disabled="isLoading"
      >
        Save Changes
      </button>
    </div>

    <ReusableModal
      :show="showConfirmModal"
      size="sm"
      @close="showConfirmModal = false"
    >
      <p class="mb-4">Are you sure you want to update the active state list?</p>
      <template #footer>
        <button
          class="px-4 py-2 mr-2 bg-gray-300 text-gray-800 hover:bg-gray-400 rounded-md"
          @click="showConfirmModal = false"
        >
          Cancel
        </button>
        <button
          class="px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 rounded-md"
          @click="saveStatus"
        >
          Confirm
        </button>
      </template>
    </ReusableModal>
  </div>
</template>

<script>
import ReusableModal from "@/components/ReusableModal.vue";
import GlobalLoader from "@/components/GlobalLoader.vue";
import { useFetchData } from "@/composables/useFetchData";
import BaseButton from "../BaseButton.vue";

export default {
  name: "ManageStates",
  components: {
    ReusableModal,
    GlobalLoader,
  },
  data() {
    return {
      inactiveStates: [],
      activeStates: [],
      isLoading: false,
      showConfirmModal: false,
    };
  },
  created() {
    this.fetchStates();
  },
  methods: {
    async fetchStates() {
      this.isLoading = true;
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-states`
      );
      await fetchData({ method: "POST" });

      if (data.value && data.value.status && data.value.data) {
        const allStates = data.value.data;
        this.activeStates = allStates.filter((s) => s.status === "active");
        this.inactiveStates = allStates.filter((s) => s.status !== "active");
      } else {
        this.activeStates = [];
        this.inactiveStates = [];
      }

      this.isLoading = false;
    },

    moveToActive(state) {
      this.inactiveStates = this.inactiveStates.filter(
        (s) => s.id !== state.id
      );
      this.activeStates.push(state);
    },

    moveToInactive(state) {
      this.activeStates = this.activeStates.filter((s) => s.id !== state.id);
      this.inactiveStates.push(state);
    },

    async saveStatus() {
      this.showConfirmModal = false;
      this.isLoading = true;

      const activeIds = this.activeStates.map((s) => s.id);
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/update-active-states`
      );
      await fetchData({
        method: "POST",
        body: { active_ids: activeIds },
      });

      if (data.value && data.value.status) {
        this.$toast.success(`State statuses updated successfully`);
      } else {
        alert("Error: " + (data.value?.message || "Update failed"));
      }

      this.isLoading = false;
    },
  },
};
</script>
