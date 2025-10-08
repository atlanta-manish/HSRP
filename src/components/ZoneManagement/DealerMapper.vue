<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-10 px-2"
  >
    <div class="max-w-5xl mx-auto bg-white border border-gray-100 p-8">
      <h2
        class="text-2xl font-extrabold text-center text-gray-700 text-transparent mb-8 tracking-tight drop-shadow-lg"
      >
        Assign Printer to Dealer
      </h2>

      <GlobalLoader v-if="isLoading" message="Processing..." />

      <!-- State, Zone, Printer Selectors -->
      <div class="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-gray-700 font-semibold mb-2"
            >Select State</label
          >
          <select
            v-model="selectedState"
            class="w-full p-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
            @change="onStateChange"
          >
            <option disabled value="">Select State</option>
            <option v-for="state in states" :key="state.id" :value="state.id">
              {{ state.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-gray-700 font-semibold mb-2"
            >Select Zone</label
          >
          <select
            v-model="selectedZone"
            class="w-full p-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
            :disabled="zones.length === 0"
            :class="zones.length === 0 ? 'bg-gray-200' : ''"
            :aria-label="zones.length === 0 ? 'No Zone Available' : ''"
            @change="onZoneChange"
          >
            <option disabled value="">Select Zone</option>
            <option v-for="zone in zones" :key="zone.id" :value="zone.id">
              {{ zone.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-gray-700 font-semibold mb-2"
            >Select Printer</label
          >
          <select
            v-model="selectedPrinter"
            class="w-full p-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
            :disabled="printers.length === 0"
            :class="printers.length === 0 ? 'bg-gray-200' : ''"
            :aria-label="printers.length === 0 ? 'No Zone Available' : ''"
            @change="onPrinterChange"
          >
            <option disabled value="">Select Printer</option>
            <option
              v-for="printer in printers"
              :key="printer.id"
              :value="printer.id"
            >
              {{ printer.company || printer.name }}
            </option>
          </select>
        </div>
      </div>

      <!-- Dealer Mapping -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8"
        v-if="selectedPrinter"
      >
        <!-- Available Dealers (unmapped only) -->
        <div
          class="bg-gradient-to-b from-gray-50 to-white border border-blue-100 rounded-3xl shadow-lg p-6"
        >
          <h3
            class="text-xl font-bold text-blue-700 mb-5 flex items-center gap-3"
          >
            <i class="fas fa-users text-blue-500"></i>
            Available Dealers
            <span
              class="ml-auto bg-blue-100 text-blue-600 rounded-full px-3 py-2 text-xs font-semibold"
              >{{ availableDealers.length }}</span
            >
          </h3>
          <ul class="h-80 overflow-y-auto divide-y divide-blue-100">
            <li
              v-for="dealer in availableDealers"
              :key="dealer.id"
              @click="addToAssigned(dealer)"
              class="group p-4 rounded-lg hover:bg-blue-100 cursor-pointer flex flex-col gap-1 transition-all duration-150"
            >
              <div class="flex justify-between items-center">
                <span
                  class="font-medium text-gray-800 group-hover:text-blue-700"
                >
                  {{ dealer.name }}
                </span>
                <span
                  class="bg-blue-500 text-white text-xs px-3 py-[0.35rem] rounded-md shadow-sm group-hover:bg-blue-600 transition"
                >
                  Assign
                </span>
              </div>
              <div class="text-xs text-gray-500">{{ dealer.email }}</div>
            </li>
            <li
              v-if="!availableDealers.length"
              class="text-center text-gray-400 py-10"
            >
              No dealers available.
            </li>
          </ul>
        </div>

        <!-- Assigned Dealers -->
        <div
          class="bg-gradient-to-b from-gray-50 to-white border border-purple-100 rounded-3xl shadow-lg p-6"
        >
          <h3
            class="text-xl font-bold text-purple-700 mb-5 flex items-center gap-3"
          >
            <i class="fas fa-user-check text-purple-500"></i>
            Assigned Dealers
            <span
              class="ml-auto bg-purple-100 text-purple-600 rounded-full px-3 py-2 text-xs font-semibold"
              >{{ assignedDealers.length }}</span
            >
          </h3>
          <ul class="h-80 overflow-y-auto divide-y divide-purple-100">
            <li
              v-for="dealer in assignedDealers"
              :key="dealer.id"
              @click="removeFromAssigned(dealer)"
              class="group p-4 rounded-lg hover:bg-purple-100 cursor-pointer flex flex-col gap-1 transition-all duration-150"
            >
              <div class="flex justify-between items-center">
                <span
                  class="font-medium text-gray-800 group-hover:text-purple-700"
                >
                  {{ dealer.name }}
                </span>
                <span
                  class="px-3 py-1 rounded border-gray-500 border-xl text-black"
                >
                  <TrashIcon class="h-6 w-6 text-red-400 hover:text-red-600" />
                </span>
              </div>
              <div class="text-xs text-gray-500">{{ dealer.email }}</div>
            </li>
            <li
              v-if="!assignedDealers.length"
              class="text-center text-gray-400 py-10"
            >
              No dealers assigned.
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-10 text-center" v-if="selectedPrinter">
        <button
          @click="saveDealerMapping"
          class="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-2 rounded-md shadow-lg font-bold text-lg tracking-wide hover:scale-105 transition"
          :disabled="isLoading"
        >
          Save
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import GlobalLoader from "@/components/GlobalLoader.vue";
import { useFetchData } from "@/composables/useFetchData";
import { TrashIcon } from "@heroicons/vue/24/outline";

export default {
  name: "AssignPrinterToDealer",
  components: { GlobalLoader, TrashIcon },
  data() {
    return {
      states: [],
      zones: [],
      printers: [],
      availableDealers: [],
      assignedDealers: [],
      selectedState: "",
      selectedZone: "",
      selectedPrinter: "",
      isLoading: false,
    };
  },
  methods: {
    async loadStates() {
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-states`
      );
      await fetchData({ method: "POST" });
      this.states =
        data.value?.data?.filter((s) => s.status === "active") || [];
    },
    async fetchZones() {
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-zones-by-state`
      );
      await fetchData({
        method: "POST",
        body: { state_id: this.selectedState },
      });
      this.zones = data.value?.data || [];
    },
    async fetchPrinters() {
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-zone-printers`
      );
      await fetchData({ method: "POST", body: { zone_id: this.selectedZone } });
      this.printers = data.value?.data || [];
    },
    // Fetch only UNMAPPED dealers in the state
    async fetchAvailableDealers() {
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-dealers-by-state`
      );
      await fetchData({
        method: "POST",
        body: { state_id: this.selectedState, unmapped: true },
      });
      this.availableDealers = data.value?.data || [];
    },
    // Fetch dealers assigned to the selected printer
    async fetchAssignedDealers() {
      if (!this.selectedPrinter) {
        this.assignedDealers = [];
        return;
      }
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-dealer-printer-mapping`
      );
      await fetchData({
        method: "POST",
        body: { printer_id: this.selectedPrinter },
      });
      this.assignedDealers = data.value?.data || [];
    },
    async onStateChange() {
      this.selectedZone = "";
      this.selectedPrinter = "";
      this.zones = [];
      this.printers = [];
      this.availableDealers = [];
      this.assignedDealers = [];
      if (this.selectedState) {
        await this.fetchZones();
      }
    },
    async onZoneChange() {
      this.selectedPrinter = "";
      this.printers = [];
      this.availableDealers = [];
      this.assignedDealers = [];
      if (this.selectedZone) {
        await this.fetchPrinters();
        await this.fetchAvailableDealers();
      }
    },
    async onPrinterChange() {
      this.assignedDealers = [];
      if (this.selectedPrinter) {
        await this.fetchAssignedDealers();
      }
    },
    addToAssigned(dealer) {
      // Only add if not already assigned
      if (!this.assignedDealers.some((d) => d.id === dealer.id)) {
        this.assignedDealers.push(dealer);
        // Remove from availableDealers
        this.availableDealers = this.availableDealers.filter(
          (d) => d.id !== dealer.id
        );
      }
    },
    removeFromAssigned(dealer) {
      this.assignedDealers = this.assignedDealers.filter(
        (d) => d.id !== dealer.id
      );
      // Add back to availableDealers (if still unmapped)
      if (!this.availableDealers.some((d) => d.id === dealer.id)) {
        this.availableDealers.push(dealer);
      }
    },
    async saveDealerMapping() {
      if (!this.selectedPrinter) {
        this.$toast.error("Please select a printer.");
        return;
      }
      this.isLoading = true;
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/map-printer-to-dealers`
      );
      // --- CRITICAL FIX: Always send dealer_ids as an array, even if empty ---
      await fetchData({
        method: "POST",
        body: {
          printer_id: this.selectedPrinter,
          dealer_ids: Array.isArray(this.assignedDealers)
            ? this.assignedDealers.map((d) => d.id)
            : [],
        },
      });
      this.isLoading = false;
      if (data.value?.status) {
        this.$toast.success("Mapping updated successfully");
        await this.fetchAvailableDealers();
        await this.fetchAssignedDealers();
      } else {
        this.$toast.error(data.value?.message || "Failed.");
      }
    },
  },
  mounted() {
    this.loadStates();
  },
};
</script>
