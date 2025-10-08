<template>
  <div class="p-6 max-w-4xl mx-auto bg-white shadow-xl border border-gray-100">
    <h2 class="text-2xl font-bold text-gray-700 mb-6 text-center">Map Printers to Zones</h2>

    <GlobalLoader v-if="isLoading" message="Processing..." />

    <!-- State Selector -->
    <div class="mb-4">
      <label class="block text-gray-700 mb-1">Select State</label>
      <select v-model="selectedState" class="w-full p-2 border rounded">
        <option disabled value="">Select State</option>
        <option v-for="state in states" :key="state.id" :value="state.id">{{ state.name }}</option>
      </select>
    </div>

    <!-- Zone Selector -->
    <div class="mb-4" v-if="selectedState">
      <label class="block text-gray-700 mb-1">Select Zone</label>
      <select v-model="selectedZone" class="w-full p-2 border rounded" :disabled="zones.length === 0">
        <option disabled value="">Select Zone</option>
        <option v-for="zone in zones" :key="zone.id" :value="zone.id">{{ zone.name }}</option>
      </select>
    </div>

    <!-- Printers Mapping -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6" v-if="printers.length && selectedZone">
      <!-- Available Printers -->
      <div class="bg-white border rounded-2xl shadow-sm p-5">
        <h3 class="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <i class="fas fa-print text-blue-500"></i>
          Available Printers
        </h3>
        <ul class="h-80 overflow-y-auto divide-y divide-gray-100">
          <li v-for="printer in availablePrinters" :key="printer.id" @click="addToZone(printer)"
            class="group p-3 rounded-md hover:bg-blue-50 cursor-pointer transition-all duration-200">
            <div class="flex justify-between items-center mb-1">
              <span class="font-medium text-gray-800 group-hover:text-blue-600">
                {{ printer.company }}
              </span>
              <span class="bg-green-500 text-white text-xs px-3 py-1 rounded-full shadow-sm">
                Add
              </span>
            </div>
            <div class="text-sm text-gray-500">
              {{ printer.address }} - {{ printer.pincode }} | {{ printer.phone }}
            </div>
          </li>
        </ul>
      </div>

      <!-- Printers in Zone -->
      <div class="bg-white border rounded-2xl shadow-sm p-5">
        <h3 class="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <i class="fas fa-map-marker-alt text-purple-500"></i>
          Printers in Zone
        </h3>
        <ul class="h-80 overflow-y-auto divide-y divide-gray-100">
          <li v-for="printer in zonePrinters" :key="printer.id" @click="removeFromZone(printer)"
            class="group p-3 rounded-md hover:bg-red-50  cursor-pointer transition-all duration-200">
            <div class="flex justify-between items-center mb-1">
              <span class="font-medium text-gray-800 group-hover:text-red-600">
                {{ printer.company }}
              </span>
              <span class="bg-red-200 text-red-800 text-xs px-3 py-1 rounded-full border border-red-400">
                Remove
              </span>
            </div>
            <div class="text-sm text-gray-500">
              {{ printer.address }} - {{ printer.pincode }} | {{ printer.phone }}
            </div>
          </li>
        </ul>
      </div>
    </div>

    <div class="mt-6 text-center" v-if="selectedZone">
      <button class="bg-green-600 text-white px-6 py-2 rounded shadow" @click="saveZoneMapping">
        Save
      </button>
    </div>
  </div>
</template>

<script>
import GlobalLoader from '@/components/GlobalLoader.vue';
import { useFetchData } from '@/composables/useFetchData';

export default {
  name: 'ZonePrinterMapper',
  components: { GlobalLoader },
  data() {
    return {
      states: [],
      zones: [],
      printers: [],
      zonePrinters: [],
      mappedPrinters: [],
      selectedState: '',
      selectedZone: '',
      isLoading: false,
    };
  },
  computed: {
    availablePrinters() {
      return this.printers.filter(
        (printer) =>
          printer.status === 'active' &&
          !this.mappedPrinters.some((mp) => mp.id === printer.id)
      );
    },
  },
  watch: {
    selectedState(newVal) {
      if (newVal) {
        this.selectedZone = '';
        this.zonePrinters = [];
        this.fetchZones();
        this.fetchPrinters();
      } else {
        this.zones = [];
        this.printers = [];
        this.zonePrinters = [];
        this.mappedPrinters = [];
      }
    },
    selectedZone(newVal) {
      if (newVal) {
        this.fetchZonePrinters();
      } else {
        this.zonePrinters = [];
      }
    },
  },
  mounted() {
    this.loadStates();
  },
  methods: {
    async loadStates() {
      const { data, fetchData } = useFetchData(`${this.$apiBase}/admin/get-states`);
      await fetchData({ method: 'POST' });
      this.states = data.value?.data?.filter((s) => s.status === 'active') || [];
    },
    async fetchZones() {
      const { data, fetchData } = useFetchData(`${this.$apiBase}/admin/get-zones-by-state`);
      await fetchData({ method: 'POST', body: { state_id: this.selectedState } });
      this.zones = data.value?.data || [];
      await this.fetchAllMappedPrinters();
    },
    async fetchPrinters() {
      const { data, fetchData } = useFetchData(`${this.$apiBase}/admin/get-printers-by-state`);
      await fetchData({ method: 'POST', body: { state_id: this.selectedState } });
      this.printers = data.value?.data || [];
    },
    async fetchZonePrinters() {
      const { data, fetchData } = useFetchData(`${this.$apiBase}/admin/get-zone-printers`);
      await fetchData({ method: 'POST', body: { zone_id: this.selectedZone } });
      this.zonePrinters = data.value?.data || [];
    },
    async fetchAllMappedPrinters() {
      this.mappedPrinters = [];
      for (const zone of this.zones) {
        const { data, fetchData } = useFetchData(`${this.$apiBase}/admin/get-zone-printers`);
        await fetchData({ method: 'POST', body: { zone_id: zone.id } });
        const printersInZone = data.value?.data || [];
        this.mappedPrinters.push(...printersInZone);
      }
      // Remove duplicates
      const uniqueMap = {};
      this.mappedPrinters = this.mappedPrinters.filter((printer) => {
        if (uniqueMap[printer.id]) return false;
        uniqueMap[printer.id] = true;
        return true;
      });
    },
    addToZone(printer) {
      if (!this.zonePrinters.some((p) => p.id === printer.id)) {
        this.zonePrinters.push(printer);
      }
    },
    removeFromZone(printer) {
      this.zonePrinters = this.zonePrinters.filter((p) => p.id !== printer.id);
    },
    async saveZoneMapping() {
      if (!this.selectedZone) {
        alert('Please select a zone.');
        return;
      }
      this.isLoading = true;
      const { data, fetchData } = useFetchData(`${this.$apiBase}/admin/map-printers-to-zone`);
      await fetchData({
        method: 'POST',
        body: {
          zone_id: this.selectedZone,
          printer_ids: this.zonePrinters.map((p) => p.id),
        },
      });
      this.isLoading = false;
      if (data.value?.status) {
        this.$toast.success(`Updated successfully`);
        await this.fetchAllMappedPrinters();
        this.fetchZonePrinters();
      } else {
        alert(data.value?.message || 'Failed.');
      }
    },
  },
};
</script>
