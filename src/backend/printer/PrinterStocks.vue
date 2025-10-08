<template>
  <PrinterLayout>
    <div class="min-h-screen flex justify-center items-start py-10">
      <div class="max-w-6xl space-y-8 px-4 w-full min-w-[900px] bg-white rounded ">
        <!-- Header -->
        <div class="text-center">
          <h2 class="text-4xl font-extrabold tracking-tight drop-shadow-sm">Stocks</h2>
        </div>

        <!-- Table Section -->
        <div class="overflow-x-auto  bg-white rounded backdrop-blur-lg">
          <table class="min-w-full text-left text-sm">
            <thead class="bg-blue-50 text-gray-700 tracking-wider text-xs font-semibold">
              <tr>
                <th class="px-3 py-3">SKU Code</th>
                <th class="px-3 py-3">Plate</th>
                <th class="px-3 py-3">Vehicle</th>
                <th class="px-3 py-3">Fuel</th>
                <th class="px-3 py-3">Color</th>
                <th class="px-3 py-3">Material</th>
                <th class="px-3 py-3">Size</th>
                <th class="px-3 py-3">Description</th>
                <th class="px-3 py-3">Quantity</th>
                <th class="px-3 py-3">Last Updated</th>

              </tr>
            </thead>
            <tbody class="divide-y divide-indigo-100">
              <template v-for="data in inventory" :key="data.id">
                <tr class="hover:bg-indigo-50/70 transition duration-200">
                  <td class="px-3 py-4 font-medium text-gray-800">{{ data.sku?.sku_code }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ $capitalize(data.sku?.plate_type) }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ data.sku?.vehicle_type }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ $capitalize(data.sku?.fuel_type) }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ $capitalize(data.sku?.color) }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ data.sku?.material }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ data.sku?.size }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ data.sku?.description ?? '-' }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ data.quantity }}</td>
                  <td class="px-3 py-4 text-gray-500">{{ $formatDate(data.updated_at) }}</td>

                </tr>
              </template>
              <tr v-if="inventory.length === 0">
                <td colspan="12" class="text-center py-8 text-gray-400 italic">No Stocks found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </PrinterLayout>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData';
import PrinterLayout from '@/layout/PrinterLayout.vue';

export default {
  name: 'PrinterStocks',
  components: { PrinterLayout },

  data() {
    return {
      inventory: [],
      isLoading: false,
    };
  },

  created() {
    this.fetchStocks();
  },

  methods: {
    async fetchStocks() {
      this.isLoading = true;
      const { data, fetchData, isLoading } = useFetchData(`${this.$apiBase}/printer/printer-stock`);
      this.isLoading = isLoading.value;
      await fetchData({ method: 'POST' });
      this.inventory = Array.isArray(data.value?.data) ? data.value.data : [];
    },
   

  },
};
</script>
