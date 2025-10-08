<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <h1 class="text-4xl font-extrabold mb-8 text-gray-700 tracking-tight">Plate SKU Inventory</h1>

    <!-- Add SKU Button -->
    <div class="mb-6 flex justify-between items-center">
      <button
        class="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-lg font-semibold shadow flex items-center gap-2"
        @click="showForm = !showForm">
        <span v-if="showForm">Close</span>
        <span v-else>+ Add New SKU</span>
      </button>
    </div>

    <!-- SKU Form -->
    <transition name="fade">
      <form v-if="showForm" @submit.prevent="handleSubmit"
        class="bg-white p-6 shadow-lg rounded-xl mb-8 border space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-gray-700 font-medium mb-1">SKU Code</label>
            <input v-model="form.sku_code" placeholder="SKU Code" required class="input" />
          </div>
          <div>
            <label class="block text-gray-700 font-medium mb-1">Description</label>
            <input v-model="form.description" placeholder="Description" class="input" />
          </div>
          <div>
            <label class="block text-gray-700 font-medium mb-1">Plate Type</label>
            <select v-model="form.plate_type" required class="input">
              <option disabled value="">Select Plate Type</option>
              <option value="front">Front</option>
              <option value="rear">Rear</option>
              <option value="both">Both</option>
            </select>
          </div>
          <div>
            <label class="block text-gray-700 font-medium mb-1">Vehicle Type</label>
            <select v-model="form.vehicle_type" required class="input">
              <option disabled value="">Select Vehicle Type</option>
              <option value="2W">2W</option>
              <option value="3W">3W</option>
              <option value="4W">4W</option>
            </select>
          </div>
          <div>
            <label class="block text-gray-700 font-medium mb-1">Fuel Type</label>
            <select v-model="form.fuel_type" required class="input">
              <option disabled value="">Select Fuel Type</option>
              <option value="petrol">Petrol</option>
              <option value="diesel">Diesel</option>
              <option value="cng">CNG</option>
              <option value="electric">Electric</option>
            </select>
          </div>
          <div>
            <label class="block text-gray-700 font-medium mb-1">Color</label>
            <input v-model="form.color" placeholder="Color" required class="input" />
          </div>
          <div>
            <label class="block text-gray-700 font-medium mb-1">Material</label>
            <input v-model="form.material" placeholder="Material" required class="input" />
          </div>
          <div>
            <label class="block text-gray-700 font-medium mb-1">Size (optional)</label>
            <input v-model="form.size" placeholder="Size" class="input" />
          </div>
        </div>
        <div class="flex justify-end">
          <button type="submit"
            class="bg-green-600 hover:bg-green-700 transition text-white px-7 py-2 rounded-lg font-semibold shadow">
            {{ form.id ? 'Update' : 'Create' }}
          </button>
        </div>
      </form>
    </transition>

    <!-- Table of SKUs -->
    <div class="overflow-x-auto shadow rounded-lg">
      <table class="min-w-full bg-white border rounded-xl">
        <thead class="bg-blue-50 sticky top-0 z-10">
          <tr>
            <th class="p-3 font-semibold text-gray-700">SKU Code</th>
            <th class="p-3 font-semibold text-gray-700">Plate Type</th>
            <th class="p-3 font-semibold text-gray-700">Vehicle Type</th>
            <th class="p-3 font-semibold text-gray-700">Fuel</th>
            <th class="p-3 font-semibold text-gray-700">Color</th>
            <th class="p-3 font-semibold text-gray-700">Material</th>
            <th class="p-3 font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(sku, i) in skus" :key="sku.id" :class="i % 2 === 0 ? 'bg-gray-50' : 'bg-white'"
            class="border-t hover:bg-blue-100 transition">
            <td class="p-3">{{ sku.sku_code }}</td>
            <td class="p-3">{{ sku.plate_type }}</td>
            <td class="p-3">{{ sku.vehicle_type }}</td>
            <td class="p-3">{{ sku.fuel_type }}</td>
            <td class="p-3">{{ sku.color }}</td>
            <td class="p-3">{{ sku.material }}</td>
            <td class="p-3 space-x-2">
              <button class="text-blue-600 hover:underline font-medium" @click="editSku(sku)" title="Edit">Edit</button>
              <button class="text-red-600 hover:underline font-medium" @click="deleteSku(sku.id)"
                title="Delete">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- No SKUs message -->
    <div v-if="skus.length === 0" class="text-gray-400 text-center mt-10 text-lg">
      No SKUs found.
    </div>
  </div>
</template>

<style scoped>
.input {
  @apply w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 transition;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>


<script>
import { useFetchData } from '@/composables/useFetchData';

export default {
  name: 'PlateSkuManager',

  data() {
    return {
      skus: [],
      showForm: false,
      form: this.getInitialForm(),
      errors: {},
      isLoading: false,
    };
  },

  created() {
    this.fetchSkus();
  },

  methods: {
    getInitialForm() {
      return {
        id: null,
        sku_code: '',
        description: '',
        plate_type: '',
        vehicle_type: '',
        fuel_type: '',
        color: '',
        material: '',
        size: '',
      };
    },

    async fetchSkus() {
      const { data, isLoading, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory`);
      await fetchData({ method: 'GET' });

      this.isLoading = isLoading.value;

      if (data.value?.status && Array.isArray(data.value.data)) {
        this.skus = data.value.data;
      } else {
        this.skus = [];
      }
    },

    async handleSubmit() {
      this.errors = {};

      const method = this.form.id ? 'PUT' : 'POST';
      const endpoint = this.form.id
        ? `${this.$apiBase}/factory/inventory/${this.form.id}`
        : `${this.$apiBase}/factory/inventory`;

      const payload = { ...this.form };
      delete payload.created_by; // just to be safe

      const { data, fetchData } = useFetchData(endpoint);

      // IMPORTANT: Send payload as raw object, NOT stringified.
      // Let useFetchData handle JSON serialization.
      await fetchData({
        method,
        headers: { 'Content-Type': 'application/json' },
        body: payload,  // <-- send raw object here
      });

      if (data.value?.status) {
        this.$toast.success(data.value.message || (this.form.id ? 'SKU updated!' : 'SKU created!'));
        this.fetchSkus();
        this.form = this.getInitialForm();
        this.showForm = false;
      } else if (data.value?.error) {
        this.errors = data.value.error;
        this.$toast.error(data.value.message || 'Validation error');
      } else {
        this.$toast.error('Something went wrong');
      }
    },


    editSku(sku) {
      this.form = { ...sku };
      this.showForm = true;
    },

    async deleteSku(id) {
      if (!confirm('Delete this SKU?')) return;

      const { data, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/${id}`);
      await fetchData({ method: 'DELETE' });

      if (data.value?.status) {
        this.$toast.success(data.value.message || 'Deleted successfully');
        this.skus = this.skus.filter(s => s.id !== id);
      } else {
        this.$toast.error(data.value?.message || 'Failed to delete');
      }
    }
  }
};
</script>



<style scoped>
.input {
  @apply w-full p-2 border border-gray-300 rounded;
}
</style>
