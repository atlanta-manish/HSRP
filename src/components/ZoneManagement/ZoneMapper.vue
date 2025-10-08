<template>
  <div class="p-6 max-w-4xl mx-auto bg-white border border-gray-100">
    <h2 class="text-2xl font-bold text-gray-700 mb-6 text-center">
      Map Cities to Zones
    </h2>

    <GlobalLoader v-if="isLoading" message="Processing..." />

    <!-- State Selector -->
    <div class="mb-4">
      <label class="block text-gray-700 mb-1">Select State</label>
      <select v-model="selectedState" class="w-full p-2 border rounded">
        <option disabled value="">-- Select State --</option>
        <option v-for="state in states" :key="state.id" :value="state.id">
          {{ state.name }}
        </option>
      </select>
    </div>

    <!-- Zone Selector -->
    <div class="mb-4" v-if="selectedState">
      <label class="block text-gray-700 mb-1">Select Zone</label>
      <select
        v-model="selectedZone"
        class="w-full p-2 border rounded"
        :disabled="zones.length === 0"
      >
        <option disabled value="">-- Select Zone --</option>
        <option v-for="zone in zones" :key="zone.id" :value="zone.id">
          {{ zone.name }}
        </option>
      </select>
      <div class="text-right mt-2">
        <button
          @click="showZoneModal = true"
          class="bg-blue-500 rounded text-white px-4 py-2"
        >
          Create Zone
        </button>
      </div>
    </div>

    <!-- Cities Mapping -->
    <div
      class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4"
      v-if="cities.length && selectedZone"
    >
      <div class="border rounded shadow p-4 bg-gray-50">
        <h3 class="text-lg font-semibold text-gray-700 mb-3">
          Available Cities
        </h3>
        <ul class="h-80 overflow-auto divide-y divide-gray-200">
          <li
            v-for="city in availableCities"
            :key="city.id"
            class="flex justify-between items-center px-2 py-1 cursor-pointer hover:bg-gray-100"
            @click="addToZone(city)"
          >
            <span>{{ city.name }}</span>
            <span class="bg-blue-500 px-4 py-1 rounded text-white">Add</span>
          </li>
        </ul>
      </div>

      <div class="border rounded shadow p-4 bg-gray-50">
        <h3 class="text-lg font-semibold text-gray-700 mb-3">Cities in Zone</h3>
        <ul class="h-80 overflow-auto divide-y divide-gray-200">
          <li
            v-for="city in zoneCities"
            :key="city.id"
            class="flex justify-between items-center px-2 py-1 cursor-pointer hover:bg-gray-100"
            @click="removeFromZone(city)"
          >
            <span>{{ city.name }}</span>
            <span
              class="px-3 py-1 rounded border-gray-500 border-xl text-black"
            >
              <TrashIcon class="h-6 w-6 text-red-400 hover:text-red-600" />
            </span>
          </li>
        </ul>
      </div>
    </div>

    <!-- <div class="mt-6 text-center" v-if="selectedZone && zoneCities.length">
            <button class="bg-green-600 text-white px-6 py-2 rounded-full shadow"
                @click="saveZoneMapping">
                Save 
            </button>
        </div> -->

    <div class="mt-6 text-center" v-if="selectedZone">
      <button
        class="bg-blue-600 text-white px-8 py-2 rounded-md shadow"
        @click="saveZoneMapping"
      >
        Save
      </button>
    </div>

    <!-- Create Zone Modal -->
    <div
      v-if="showZoneModal"
      class="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4">
          Create New Zone
        </h3>

        <label class="block mb-2 text-sm text-gray-600">Zone Name</label>
        <input
          v-model="newZoneName"
          type="text"
          placeholder="Enter zone name"
          class="w-full p-2 border rounded mb-4"
        />

        <div class="flex justify-end gap-2">
          <button
            @click="showZoneModal = false"
            class="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>
          <button
            @click="createZone"
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import GlobalLoader from "@/components/GlobalLoader.vue";
import { useFetchData } from "@/composables/useFetchData";
import { TrashIcon } from "@heroicons/vue/24/outline";

export default {
  name: "ZoneCityMapper",
  components: { GlobalLoader, TrashIcon },
  data() {
    return {
      states: [],
      zones: [],
      cities: [],
      zoneCities: [],
      mappedCities: [], // calculated manually from all zones
      selectedState: "",
      selectedZone: "",
      newZoneName: "",
      showZoneModal: false,
      isLoading: false,
    };
  },
  computed: {
    availableCities() {
      return this.cities.filter(
        (city) =>
          !this.zoneCities.some((zc) => zc.id === city.id) &&
          !this.mappedCities.some((mc) => mc.id === city.id)
      );
    },
  },
  watch: {
    selectedState(newVal) {
      if (newVal) {
        this.selectedZone = "";
        this.zoneCities = [];
        this.fetchZones();
        this.fetchCities();
      } else {
        this.zones = [];
        this.cities = [];
        this.zoneCities = [];
        this.mappedCities = [];
      }
    },
    selectedZone(newVal) {
      if (newVal) {
        this.fetchZoneCities();
      } else {
        this.zoneCities = [];
      }
    },
  },
  mounted() {
    this.loadStates();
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
      await this.fetchAllMappedCities();
    },
    async fetchCities() {
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-city`
      );
      await fetchData({
        method: "POST",
        body: { state_id: this.selectedState },
      });
      this.cities = data.value?.data || [];
    },
    async fetchZoneCities() {
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/get-zone-cities`
      );
      await fetchData({ method: "POST", body: { zone_id: this.selectedZone } });
      this.zoneCities = data.value?.data || [];
    },
    async fetchAllMappedCities() {
      this.mappedCities = [];
      for (const zone of this.zones) {
        const { data, fetchData } = useFetchData(
          `${this.$apiBase}/admin/get-zone-cities`
        );
        await fetchData({ method: "POST", body: { zone_id: zone.id } });
        const citiesInZone = data.value?.data || [];
        this.mappedCities.push(...citiesInZone);
      }
      // remove duplicates just in case
      const uniqueMap = {};
      this.mappedCities = this.mappedCities.filter((city) => {
        if (uniqueMap[city.id]) return false;
        uniqueMap[city.id] = true;
        return true;
      });
    },
    addToZone(city) {
      if (!this.zoneCities.some((c) => c.id === city.id)) {
        this.zoneCities.push(city);
      }
    },
    removeFromZone(city) {
      this.zoneCities = this.zoneCities.filter((c) => c.id !== city.id);
    },
    // async saveZoneMapping() {
    //     if (!this.selectedZone || !this.zoneCities.length) {
    //         alert('Select zone and at least one city.');
    //         return;
    //     }
    //     this.isLoading = true;
    //     const { data, fetchData } = useFetchData(`${this.$apiBase}/admin/map-cities-to-zone`);
    //     await fetchData({
    //         method: 'POST',
    //         body: {
    //             zone_id: this.selectedZone,
    //             city_ids: this.zoneCities.map(c => c.id)
    //         }
    //     });
    //     this.isLoading = false;
    //     if (data.value?.status) {

    //         this.$toast.success(`Updated successfully`);
    //         await this.fetchAllMappedCities(); // Refresh mapped cities after saving
    //         this.fetchZoneCities(); // Refresh current zone
    //     } else {
    //         alert(data.value?.message || 'Failed.');
    //     }
    // },
    async saveZoneMapping() {
      if (!this.selectedZone) {
        alert("Please select a zone.");
        return;
      }

      this.isLoading = true;
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/map-cities-to-zone`
      );
      await fetchData({
        method: "POST",
        body: {
          zone_id: this.selectedZone,
          city_ids: this.zoneCities.map((c) => c.id), // may be empty now
        },
      });
      this.isLoading = false;

      if (data.value?.status) {
        this.$toast.success(`Updated successfully`);
        await this.fetchAllMappedCities();
        this.fetchZoneCities();
      } else {
        alert(data.value?.message || "Failed.");
      }
    },

    async createZone() {
      if (!this.selectedState || !this.newZoneName.trim()) {
        alert("Provide state and zone name.");
        return;
      }
      this.isLoading = true;
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/create-zone`
      );
      await fetchData({
        method: "POST",
        body: {
          state_id: this.selectedState,
          name: this.newZoneName.trim(),
        },
      });
      this.isLoading = false;
      if (data.value?.status) {
        await this.fetchZones();
        this.selectedZone = data.value.data.id;
        this.showZoneModal = false;
        this.newZoneName = "";
      } else {
        alert(data.value?.message || "Error creating zone.");
      }
    },
  },
};
</script>

<style scoped>
/* Optional scoped styles */
</style>
