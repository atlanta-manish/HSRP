<template>
  <div class="min-h-screen py-10 px-2">
    <div class="max-w-5xl mx-auto bg-white border border-gray-100 p-8">
      <h2
        class="text-2xl font-extrabold text-center bg-clip-text text-gray-700 mb-8 tracking-tight"
      >
        Map Printers to Zones
      </h2>

      <GlobalLoader v-if="isLoading" message="Processing..." />

      <!-- State & Zone Selectors -->
      <div class="mb-6 flex flex-col md:flex-row gap-4">
        <div class="flex-1">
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
        <div class="flex-1" v-if="selectedState">
          <label class="block text-gray-700 font-semibold mb-2"
            >Select Zone</label
          >
          <select
            v-model="selectedZone"
            class="w-full p-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-400 transition"
            :disabled="zones.length === 0"
            @change="onZoneChange"
          >
            <option disabled value="">Select Zone</option>
            <option v-for="zone in zones" :key="zone.id" :value="zone.id">
              {{ zone.name }}
            </option>
          </select>
        </div>
      </div>

      <!-- Printers Mapping -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8"
        v-if="selectedZone"
      >
        <!-- Available Printers -->
        <div
          class="bg-gradient-to-b from-gray-50 to-white border border-gray-100 rounded-lg shadow-lg p-6 transition-transform duration-300 hover:scale-[1.02]"
        >
          <h3
            class="text-xl font-bold text-blue-700 mb-5 flex items-center gap-3"
          >
            <i class="fas fa-print text-blue-500"></i>
            Available Printers
            <span
              class="ml-auto bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs font-semibold"
              >{{ unmappedPrinters.length }}</span
            >
          </h3>
          <ul
            class="h-80 overflow-y-auto divide-y divide-blue-100 scrollbar-thin scrollbar-thumb-blue-200"
          >
            <li
              v-for="printer in unmappedPrinters"
              :key="printer.id"
              @click="addToZone(printer)"
              class="group p-4 rounded-lg hover:bg-blue-100 cursor-pointer flex flex-col gap-1 transition-all duration-150"
            >
              <div class="flex justify-between items-center">
                <span
                  class="font-medium text-gray-800 group-hover:text-blue-700"
                >
                  {{ printer.company }}
                </span>
                <span
                  class="bg-blue-500 text-white text-xs px-3 py-1 rounded-md shadow-sm group-hover:bg-blue-600 transition"
                >
                  Add
                </span>
              </div>
              <div class="text-xs text-gray-500 flex items-center gap-2">
                <i class="fas fa-map-marker-alt text-blue-400"></i>
                {{ printer.address }} - {{ printer.pincode }}
              </div>
              <div class="text-xs text-gray-400 flex items-center gap-2">
                <i class="fas fa-phone-alt text-blue-300"></i>
                {{ printer.phone }}
              </div>
            </li>
            <li
              v-if="!unmappedPrinters.length"
              class="text-center text-gray-400 py-10"
            >
              No printers available.
            </li>
          </ul>
        </div>

        <!-- Printers in Zone -->
        <div
          class="bg-gradient-to-b from-gray-50 to-white border border-gray-100 rounded-lg shadow-lg p-6 transition-transform duration-300 hover:scale-[1.02]"
        >
          <h3
            class="text-xl font-bold text-purple-700 mb-5 flex items-center gap-3"
          >
            <i class="fas fa-map-marker-alt text-purple-500"></i>
            Printers in Zone
            <span
              class="ml-auto bg-gray-100 text-purple-600 rounded-full px-3 py-1 text-xs font-semibold"
              >{{ zonePrinters.length }}</span
            >
          </h3>
          <ul
            class="h-80 overflow-y-auto divide-y divide-purple-100 scrollbar-thin scrollbar-thumb-purple-200"
          >
            <li
              v-for="printer in zonePrinters"
              :key="printer.id"
              @click="removeFromZone(printer)"
              class="group p-4 rounded-lg hover:bg-purple-100 cursor-pointer flex flex-col gap-1 transition-all duration-150"
            >
              <div class="flex justify-between items-center">
                <span
                  class="font-medium text-gray-800 group-hover:text-purple-700"
                >
                  {{ printer.company }}
                </span>
                <span
                  class="px-3 py-1 rounded border-gray-500 border-xl text-black"
                >
                  <TrashIcon class="h-6 w-6 text-red-400 hover:text-red-600" />
                </span>
              </div>
              <div class="text-xs text-gray-500 flex items-center gap-2">
                <i class="fas fa-map-marker-alt text-purple-400"></i>
                {{ printer.address }} - {{ printer.pincode }}
              </div>
              <div class="text-xs text-gray-400 flex items-center gap-2">
                <i class="fas fa-phone-alt text-purple-300"></i>
                {{ printer.phone }}
              </div>
            </li>
            <li
              v-if="!zonePrinters.length"
              class="text-center text-gray-400 py-10"
            >
              No printers mapped to this zone.
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-10 text-center" v-if="selectedZone">
        <button
          @click="saveZoneMapping"
          class="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-2 rounded-md shadow-lg font-bold text-lg tracking-wide hover:scale-105 transition"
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
  name: "ZonePrinterMapper",
  components: { GlobalLoader, TrashIcon },
  data() {
    return {
      states: [],
      zones: [],
      unmappedPrinters: [],
      zonePrinters: [],
      selectedState: "",
      selectedZone: "",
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
    async fetchUnmappedPrinters() {
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-unmapped-printers`
      );
      await fetchData({
        method: "POST",
        body: { state_id: this.selectedState },
      });
      this.unmappedPrinters = data.value?.data || [];
    },
    async fetchZonePrinters() {
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-zone-printers`
      );
      await fetchData({ method: "POST", body: { zone_id: this.selectedZone } });
      this.zonePrinters = data.value?.data || [];
    },
    async onStateChange() {
      this.selectedZone = "";
      this.zones = [];
      this.unmappedPrinters = [];
      this.zonePrinters = [];
      await this.fetchZones();
      await this.fetchUnmappedPrinters();
    },
    async onZoneChange() {
      this.zonePrinters = [];
      await this.fetchZonePrinters();
    },
    addToZone(printer) {
      this.zonePrinters.push(printer);
      this.unmappedPrinters = this.unmappedPrinters.filter(
        (p) => p.id !== printer.id
      );
    },
    removeFromZone(printer) {
      this.unmappedPrinters.push(printer);
      this.zonePrinters = this.zonePrinters.filter((p) => p.id !== printer.id);
    },
    async saveZoneMapping() {
      if (!this.selectedZone) {
        alert("Please select a zone.");
        return;
      }
      this.isLoading = true;
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/update-zone-printers`
      );
      await fetchData({
        method: "POST",
        body: {
          zone_id: this.selectedZone,
          printer_ids: this.zonePrinters.map((p) => p.id),
        },
      });
      this.isLoading = false;
      if (data.value?.status) {
        this.$toast.success(`Updated successfully`);
        await this.fetchUnmappedPrinters();
        await this.fetchZonePrinters();
      } else {
        alert(data.value?.message || "Failed.");
      }
    },
  },
  mounted() {
    this.loadStates();
  },
};
</script>
