<template>
  <div class="p-6 max-w-4xl mx-auto bg-white border border-gray-100 rounded-lg">
    <h2 class="text-2xl font-bold text-gray-700 mb-8 text-center">
      Manage Serviceable City
    </h2>

    <GlobalLoader v-if="isLoading" message="Loading..." />

    <!-- State Dropdown -->
    <div class="mb-6">
      <label class="block text-gray-700 mb-1">Select State</label>
      <select
        v-model="selectedState"
        @change="fetchDistricts"
        class="w-full p-2 border rounded"
      >
        <option disabled value="">Choose a state</option>
        <option v-for="state in states" :key="state.id" :value="state.id">
          {{ state.name }}
        </option>
      </select>
    </div>

    <!-- District Mapping -->
    <div v-if="selectedState" class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Inactive -->
      <div class="shadow p-4 bg-gray-50">
        <h3 class="text-lg font-semibold text-gray-600 mb-3 flex items-center">
          <span
            class="inline-block w-2 h-2 bg-red-400 rounded-full mr-2"
          ></span>
          Non Serviceable Districts
        </h3>
        <ul class="h-80 overflow-auto divide-y divide-gray-200">
          <li
            v-for="district in inactiveDistricts"
            :key="district.id"
            class="flex items-center px-4 py-2 hover:bg-blue-50 cursor-pointer rounded group"
            @click="moveToActive(district)"
          >
            <span class="flex-1">{{ district.name }}</span>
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

      <!-- Active -->
      <div class="shadow p-4 bg-gray-50">
        <h3 class="text-lg font-semibold text-gray-700 mb-3 flex items-center">
          <span
            class="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"
          ></span>
          Serviceable Districts
        </h3>
        <ul class="h-80 overflow-auto divide-y divide-blue-100">
          <li
            v-for="district in activeDistricts"
            :key="district.id"
            class="flex items-center px-4 py-2 hover:bg-blue-100 cursor-pointer rounded group"
            @click="moveToInactive(district)"
          >
            <span class="flex-1">{{ district.name }}</span>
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

    <!-- Save Button -->
    <div class="mt-8 text-center" v-if="selectedState">
      <button
        class="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md shadow-lg transition-all hover:scale-[1.05]"
        @click="showConfirmModal = true"
      >
        Save Changes
      </button>
    </div>

    <!-- Confirm Modal -->
    <ReusableModal
      :show="showConfirmModal"
      size="sm"
      @close="showConfirmModal = false"
    >
      <p class="mb-4">Are you sure you want to update the district list?</p>
      <template #footer>
        <button
          class="px-4 py-2 mr-2 bg-gray-200 text-gray-800 hover:bg-gray-300 rounded-md"
          @click="showConfirmModal = false"
        >
          Cancel
        </button>
        <button
          class="px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 rounded-md"
          @click="saveDistricts"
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

export default {
  name: "ManageDistricts",
  components: {
    ReusableModal,
    GlobalLoader,
  },
  data() {
    return {
      states: [],
      selectedState: "",
      activeDistricts: [],
      inactiveDistricts: [],
      isLoading: false,
      showConfirmModal: false,
    };
  },
  async created() {
    const { data, fetchData } = useFetchData(
      `${this.$apiBase}/admin/get-states`
    );
    await fetchData({ method: "POST" });
    this.states = data.value?.data?.filter((s) => s.status === "active") || [];
  },
  methods: {
    async fetchDistricts() {
      this.activeDistricts = [];
      this.inactiveDistricts = [];
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-city`
      );
      await fetchData({
        method: "POST",
        body: { state_id: this.selectedState },
      });

      if (data.value?.status) {
        const all = data.value.data;
        this.activeDistricts = all.filter((d) => d.status === "active");
        this.inactiveDistricts = all.filter((d) => d.status !== "active");
      }
    },
    moveToActive(d) {
      this.inactiveDistricts = this.inactiveDistricts.filter(
        (x) => x.id !== d.id
      );
      this.activeDistricts.push(d);
    },
    moveToInactive(d) {
      this.activeDistricts = this.activeDistricts.filter((x) => x.id !== d.id);
      this.inactiveDistricts.push(d);
    },
    async saveDistricts() {
      this.showConfirmModal = false;
      this.isLoading = true;

      const updates = [
        ...this.activeDistricts.map((d) => ({
          city_id: d.id,
          status: "active",
        })),
        ...this.inactiveDistricts.map((d) => ({
          city_id: d.id,
          status: "inactive",
        })),
      ];

      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/update-city-status`
      );

      await fetchData({
        method: "POST",
        body: { updates },
      });

      if (data.value?.status) {
        this.$toast.success(`District statuses updated successfully`);
      } else {
        alert(
          "Some updates failed: " + (data.value?.message || "Unknown error")
        );
      }

      this.isLoading = false;
    },
  },
};
</script>
