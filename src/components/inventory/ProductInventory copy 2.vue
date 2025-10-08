<template>
  
  <div class="min-h-screen">
    <div class="max-w-6xl space-y-8 px-4 w-full min-w-[900px]">

      <!-- Header -->
      <div class="text-center">
        <h2 class="text-4xl font-extrabold tracking-tight drop-shadow-sm">
         Product Inventory
        </h2>
      </div>

      <!-- Toggle Button -->
      <div class="flex justify-start" v-if="activeView === 'default' || activeView === 'form'">
        <button @click="toggleForm"
          class="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-md transition duration-300">
          {{ showForm ? 'Cancel' : 'Add Stocks' }}
        </button>
      </div>

      <!-- Add Stock Form -->
      <transition name="fade" mode="out-in">
        <div v-if="activeView === 'form'" key="form" class="bg-white/80 backdrop-blur-xl border border-gray-200 transition-all">
          <form @submit.prevent="submitInventory" class="space-y-6 p-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

              <!-- SKU Dropdown or Display -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">SKU</label>
                <div v-if="form.id" class="px-4 py-3 border border-gray-300 bg-gray-100 rounded-xl text-gray-800">
                  {{ selectedSku?.sku_code }} | {{ selectedSku?.description }}
                </div>
                <div v-else>
                  <template v-if="availableSkus.length > 0">
                    <select v-model="form.sku_id"
                      class="w-full px-4 py-3 border border-gray-300 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition">
                      <option disabled value="">-- Select SKU --</option>
                      <option v-for="sku in availableSkus" :key="sku.id" :value="sku.id">
                        {{ sku.sku_code }} | {{ sku.description }}
                      </option>
                    </select>
                  </template>
                  <template v-else>
                    <div class="px-4 py-3 border border-yellow-300 bg-yellow-50 text-yellow-700 rounded-xl text-sm">
                      All SKUs already have inventory. You can only add quantity to existing ones.
                    </div>
                  </template>
                </div>
                <p v-if="errors.sku_id" class="text-sm text-red-600 mt-1">{{ errors.sku_id[0] }}</p>
              </div>

              <!-- Quantity -->
              <div v-if="form.id || availableSkus.length > 0">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  <span v-if="form.id">Add Quantity (<span class="text-red-600 font-semibold">Current: {{ getExistingQuantity(form.id) }}</span>)</span>
                  <span v-else>Quantity</span>
                </label>
                <input type="number" v-model.number="form.quantity" min="0" required
                  class="w-full px-4 py-3 border border-gray-300 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
                <p v-if="errors.quantity" class="text-sm text-red-600 mt-1">{{ errors.quantity[0] }}</p>
              </div>
            </div>

            <!-- Submit -->
            <div class="flex justify-start" v-if="form.id || availableSkus.length > 0">
              <button
                class="bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition duration-300">
                {{ form.id ? 'Add Quantity' : 'Add Inventory' }}
              </button>
            </div>
          </form>
        </div>
      </transition>

      <!-- Table Section -->
      <transition name="fade" mode="out-in">
        <div v-if="activeView === 'default'" key="table" class="overflow-hidden">
          <div class="overflow-x-auto rounded-2xl shadow-xl bg-white/80 backdrop-blur-lg p-6">
            <table class="min-w-full text-left text-sm">
              <thead class="bg-gray-200 text-gray-700 uppercase tracking-wider text-xs font-semibold">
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
                  <th class="px-6 py-3">Action</th>
                  <th class="px-6 py-3">Allocate</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-indigo-100">
                <tr v-for="entry in inventory" :key="entry.id" class="hover:bg-indigo-50/70 transition duration-200">
                  <td class="px-3 py-4 font-medium text-gray-800">{{ entry.sku?.sku_code }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ $capitalize(entry.sku?.plate_type) }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ entry.sku?.vehicle_type }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ $capitalize(entry.sku?.fuel_type) }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ $capitalize(entry.sku?.color) }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ entry.sku?.material }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ entry.sku?.size }}</td>
                  <td class="px-3 py-4 text-gray-700">{{ entry.sku?.description }}</td>
                  <td class="px-3 py-4">
                    <span :class="[
                      'px-3 py-1 rounded-full text-xs font-semibold shadow',
                      entry.quantity < 500 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-green-100 text-green-700'
                    ]">
                      {{ entry.quantity }}
                    </span>
                  </td>
                  <td class="px-3 py-4 text-gray-500">{{ formatDate(entry.updated_at) }}</td>
                  <td class="px-6 py-4 space-x-2">
                    <button @click="editEntry(entry)"
                      class="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm font-medium shadow-sm">
                      Add Quantity
                    </button>
                  </td>
                  <td class="px-6 py-4 space-x-2">
                    <button @click="toggleAllocateForm(entry)"
                      class="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm font-medium shadow-sm">
                      Plate Allocate
                    </button>
                  </td>
                </tr>
                <tr v-if="inventory.length === 0">
                  <td colspan="12" class="text-center py-8 text-gray-400 italic">No inventory found.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </transition>

      <!-- Allocation Form -->
      <transition name="fade" mode="out-in">
        <div v-if="activeView === 'allocate'" key="allocate-form"
          class="bg-white/80 backdrop-blur-xl border border-gray-200 p-6 rounded-xl mt-6 transition-all">
          <h3 class="text-xl font-semibold mb-4">Allocate Plates - {{ selectedAllocationEntry?.sku?.sku_code }}</h3>
          <form @submit.prevent="submitAllocation" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Quantity to Allocate</label>
              <input type="number" v-model.number="allocateQuantity" min="1"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>
            <div class="flex gap-3">
              <button type="submit"
                class="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-semibold shadow">
                Allocate
              </button>
              <button @click="cancelAllocation"
                class="bg-gray-300 hover:bg-gray-400 text-gray-800 px-5 py-2 rounded-xl font-medium shadow">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </transition>

    </div>
  </div>
</template>




<script>
import { useFetchData } from '@/composables/useFetchData';

export default {
  name: 'PlateInventory',

  data() {
    return {
      inventory: [],
      skuList: [],
      form: {
        id: null,
        sku_id: '',
        quantity: 0,
      },
      errors: {},
      isLoading: false,
      selectedAllocationEntry: null,
      allocateQuantity: 0,
      activeView: 'default', // 'default', 'form', 'allocate'
    };
  },

  computed: {
    availableSkus() {
      if (this.form.id) return [];
      const usedSkuIds = this.inventory.map((item) => item.sku_id);
      return this.skuList.filter((sku) => !usedSkuIds.includes(sku.id));
    },
    selectedSku() {
      return this.skuList.find((sku) => sku.id === this.form.sku_id) || {};
    },
    showForm() {
      return this.activeView === 'form';
    },
    showTable() {
      return this.activeView === 'default';
    },
    showAllocateForm() {
      return this.activeView === 'allocate';
    }
  },

  created() {
    this.fetchSkus();
    this.fetchInventory();
  },

  methods: {
    async fetchInventory() {
      const { data, isLoading, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/plate-inventory/list`);
      this.isLoading = isLoading.value;
      await fetchData({ method: 'POST' });
      this.inventory = Array.isArray(data.value?.data) ? data.value.data : [];
    },

    async fetchSkus() {
      const { data, isLoading, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/plate-skus`);
      this.isLoading = isLoading.value;
      await fetchData({ method: 'POST' });
      this.skuList = Array.isArray(data.value?.data) ? data.value.data : [];
    },

    toggleForm() {
      this.resetForm();
      this.activeView = this.activeView === 'form' ? 'default' : 'form';
    },

    resetForm() {
      this.form = {
        id: null,
        sku_id: '',
        quantity: 0,
      };
      this.errors = {};
    },

    editEntry(entry) {
      this.form = {
        id: entry.id,
        sku_id: entry.sku_id,
        quantity: 0,
      };
      this.errors = {};
      this.activeView = 'form';
    },

    async submitInventory() {
      this.errors = {};
      const isUpdate = !!this.form.id;
      const endpoint = isUpdate
        ? `${this.$apiBase}/factory/inventory/plate-inventory/${this.form.id}`
        : `${this.$apiBase}/factory/inventory/plate-inventory`;

      const body = { ...this.form };

      const { data, fetchData } = useFetchData(endpoint);
      await fetchData({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      });

      if (data.value?.status) {
        const msg = isUpdate ? 'Quantity added successfully!' : 'Inventory added!';
        this.$toast.success(data.value.message || msg);
        this.resetForm();
        await this.fetchInventory();
        this.activeView = 'default';
      } else if (data.value?.error) {
        this.errors = data.value.error;
        this.$toast.error(data.value.message || 'Validation error');
      } else {
        this.$toast.error('Something went wrong');
      }
    },

    toggleAllocateForm(entry) {
      this.selectedAllocationEntry = entry;
      this.allocateQuantity = 1;
      this.activeView = 'allocate';
    },

    async submitAllocation() {
      if (this.allocateQuantity <= 0) {
        this.$toast.error('Quantity must be greater than zero');
        return;
      }

      const { data, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/plate-inventory/allocate`);
      await fetchData({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: {
          inventory_id: this.selectedAllocationEntry.id,
          quantity: this.allocateQuantity,
        },
      });

      if (data.value?.status) {
        this.$toast.success(data.value.message || 'Allocation successful!');
        await this.fetchInventory();
        this.activeView = 'default';
        this.selectedAllocationEntry = null;
        this.allocateQuantity = 0;
      } else {
        this.$toast.error(data.value?.message || 'Failed to allocate');
      }
    },

    cancelAllocation() {
      this.activeView = 'default';
      this.selectedAllocationEntry = null;
      this.allocateQuantity = 0;
    },

    getExistingQuantity(id) {
      const item = this.inventory.find((inv) => inv.id === id);
      return item ? item.quantity : 0;
    },

    formatDate(dateStr) {
      return new Date(dateStr).toLocaleString();
    },
  },
};
</script>
