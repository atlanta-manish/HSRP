<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-100 via-indigo-50 to-white">
    <div class="max-w-6xl mx-auto space-y-8">

      <!-- Header -->
      <div class="bg-gray-900 text-white shadow-lg p-6 text-center">
        <h2 class="text-4xl text-gray-400 font-extrabold tracking-tight drop-shadow-sm">
          HSRP Inventory Management
        </h2>
      </div>

      <!-- Toggle Button -->
      <div class="flex justify-start">
        <button @click="toggleForm"
          class="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-emerald-700 text-white px-2 py-2 font-semibold shadow-md transition duration-300">
          {{ showForm ? 'Cancel' : 'Add Stocks' }}
        </button>
      </div>

      <!-- Main Section (Transitioned) -->
      <transition name="fade" mode="out-in">
        <div>
          <!-- Add Stocks Form -->
          <div v-if="showForm" key="addForm"
            class="bg-white/80 backdrop-blur-xl border border-gray-200 p-8 rounded-2xl shadow-xl transition-all">
            <form @submit.prevent="submitInventory" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- SKU -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">SKU</label>
                  <div v-if="form.id" class="px-4 py-3 border border-gray-300 bg-gray-100 rounded-xl text-gray-800">
                    {{ selectedSku?.sku_code }} | {{ selectedSku?.description }}
                  </div>
                  <select v-else v-model="form.sku_id"
                    class="w-full px-4 py-3 border border-gray-300 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition">
                    <option disabled value="">-- Select SKU --</option>
                    <option v-for="sku in availableSkus" :key="sku.id" :value="sku.id">
                      {{ sku.sku_code }} | {{ sku.description }}
                    </option>
                  </select>
                  <p v-if="errors.sku_id" class="text-sm text-red-600 mt-1">{{ errors.sku_id[0] }}</p>
                </div>

                <!-- Quantity -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    <span v-if="form.id">
                      Add Quantity (<span class="text-red-600 font-semibold">Current: {{ getExistingQuantity(form.id)
                        }}</span>)
                    </span>
                    <span v-else>
                      Quantity
                    </span>
                  </label>
                  <input type="number" v-model.number="form.quantity" min="0" required
                    :placeholder="form.id ? 'Enter quantity to add' : ''"
                    class="w-full px-4 py-3 border border-gray-300 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
                  <p v-if="errors.quantity" class="text-sm text-red-600 mt-1">{{ errors.quantity[0] }}</p>
                </div>
              </div>

              <!-- Submit -->
              <div class="flex justify-start">
                <button
                  class="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition duration-300">
                  {{ form.id ? 'Add Quantity' : 'Add Inventory' }}
                </button>
              </div>
            </form>
          </div>

          <!-- Plate Allocation Form -->
          <div v-else-if="showPlateAllocationForm" key="allocationForm"
            class="bg-white/80 backdrop-blur-xl border border-gray-200 p-8 rounded-2xl shadow-xl transition-all">
            <form @submit.prevent="submitInventory" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- SKU -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">SKU</label>
                  <div v-if="form.id" class="px-4 py-3 border border-gray-300 bg-gray-100 rounded-xl text-gray-800">
                    {{ selectedSku?.sku_code }} | {{ selectedSku?.description }}
                  </div>
                  <select v-else v-model="form.sku_id"
                    class="w-full px-4 py-3 border border-gray-300 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition">
                    <option disabled value="">-- Select SKU --</option>
                    <option v-for="sku in availableSkus" :key="sku.id" :value="sku.id">
                      {{ sku.sku_code }} | {{ sku.description }}
                    </option>
                  </select>
                  <p v-if="errors.sku_id" class="text-sm text-red-600 mt-1">{{ errors.sku_id[0] }}</p>
                </div>

                <!-- Quantity -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    <span v-if="form.id">
                      Add Quantity (<span class="text-red-600 font-semibold">Current: {{ getExistingQuantity(form.id)
                        }}</span>)
                    </span>
                    <span v-else>
                      Quantity
                    </span>
                  </label>
                  <input type="number" v-model.number="form.quantity" min="0" required
                    :placeholder="form.id ? 'Enter quantity to add' : ''"
                    class="w-full px-4 py-3 border border-gray-300 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
                  <p v-if="errors.quantity" class="text-sm text-red-600 mt-1">{{ errors.quantity[0] }}</p>
                </div>
              </div>

              <!-- Submit -->
              <div class="flex justify-start">
                <button
                  class="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition duration-300">
                  {{ form.id ? 'Add Quantity' : 'Add Inventory' }}
                </button>
              </div>
            </form>
          </div>

          <!-- Table Section -->
          <div v-else key="table" class="overflow-hidden">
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
                        entry.quantity < 500 ? 'bg-red-600 text-gray-100' : 'bg-green-600 text-gray-100'
                      ]">
                        {{ entry.quantity }}
                      </span>
                    </td>
                    <td class="px-3 py-4 text-gray-500">{{ formatDate(entry.updated_at) }}</td>
                    <td class="px-6 py-4 space-x-2">
                      <button @click="editEntry(entry)"
                        class="bg-green-600 mb-2 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm font-medium shadow-sm">
                        Add Quantity
                      </button>
                      <button @click="allocatePlate(entry)"
                        class="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm font-medium shadow-sm">
                        Allocate Plate
                      </button>
                    </td>
                  </tr>
                  <tr v-if="inventory.length === 0">
                    <td colspan="11" class="text-center py-8 text-gray-400 italic">No inventory found.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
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
      showForm: false,
      form: {
        id: null,
        sku_id: '',
        quantity: 0,
      },
      errors: {},
      isLoading: false,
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
  },

  created() {
    this.fetchSkus();
    this.fetchInventory();
  },

  methods: {
    toggleForm() {
      this.resetForm();
      this.showForm = !this.showForm;
    },
    getExistingQuantity(id) {
      const item = this.inventory.find((inv) => inv.id === id);
      return item ? item.quantity : 0;
    },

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

    async submitInventory() {
      this.errors = {};
      const isUpdate = !!this.form.id;
      const endpoint = isUpdate
        ? `${this.$apiBase}/factory/inventory/plate-inventory/${this.form.id}`
        : `${this.$apiBase}/factory/inventory/plate-inventory`;

      const body = { ...this.form }; // Just send quantity, backend adds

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
        this.fetchInventory();
        this.showForm = false;
      } else if (data.value?.error) {
        this.errors = data.value.error;
        this.$toast.error(data.value.message || 'Validation error');
      } else {
        this.$toast.error('Something went wrong');
      }
    },

    editEntry(entry) {
      this.form = {
        id: entry.id,
        sku_id: entry.sku_id,
        quantity: 0,
      };
      this.errors = {};
      this.showForm = true;
    },
     allocatePlate(entry) {
      this.form = {
        id: entry.id,
        sku_id: entry.sku_id,
        quantity: 0,
      };
      this.errors = {};
      this.showPlateAllocationForm = true;
    },

    resetForm() {
      this.form = { id: null, sku_id: '', quantity: 0 };
      this.errors = {};
    },

    formatDate(dateStr) {
      return new Date(dateStr).toLocaleString();
    },
  },
};
</script>
