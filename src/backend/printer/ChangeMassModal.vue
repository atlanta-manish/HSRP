<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
  <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
    <h2 class="text-lg font-semibold text-gray-800 mb-4">Move all to dispatch status</h2>
    
    <div class="flex justify-end space-x-4 mt-6">
      <button
        class="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
        @click="$emit('cancel')"
      >
        Cancel
      </button>
      <button
        class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        :disabled="!selectedStatus || loading"
        @click="confirmMassChange"
      >
        <span v-if="loading">Updating...</span>
        <span v-else>Update</span>
      </button>
    </div>
  </div>
</div>
  
</template>

<script>
import axios from 'axios';
export default {
  name: 'ChangeMassModal',
  props: {
    selectedOrders: {
      type: Array,
      required: true
    }
  },

  data() {
    return {
      selectedStatus: '11',
  
    };
  },
  methods: {
    async confirmMassChange() {
      if (!this.selectedStatus) return;
      this.loading = true;
      try {
        const token = localStorage.getItem('token');
        const response = await axios.post(
          `${this.$apiBase}/printer/changeMass`,
          {
            hsrp_request_ids: this.selectedOrders,
            status: this.selectedStatus
          },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        this.$emit('confirmed', response.data);
      } catch (error) {
        this.$emit('error', error);
      } finally {
        this.loading = false;
      }
    }
  },
  
};
</script>
