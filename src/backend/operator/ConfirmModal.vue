<template>
  <!-- BACKDROP -->
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <!-- MODAL BOX -->
    <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
      <h2 class="text-lg font-semibold text-gray-800 mb-4">Are you sure?</h2>

<div v-if="status == 7" class="mb-4">
  <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
  <input v-model="recipientName" type="text"
    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200 text-sm mb-3"
    placeholder="Enter recipient name" />

  <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
  <input v-model="recipientPhone" type="tel"
    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200 text-sm"
    placeholder="Enter 10-digit phone number" />
</div>

<div class="flex justify-end space-x-4">
  <button
    class="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
    @click="cancelAction"
  >
    No
  </button>
  <button
    class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
    @click="confirmAction"
  >
    Yes
  </button>
</div>

    </div>
  </div>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData';

export default {
  props: {
    orderId: {
      type: [String, Number],
      required: true
    },
    status: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      recipientName: '',
      recipientPhone: ''
    };
  },
  methods: {
    cancelAction() {
      this.$emit('close');
    },
    async confirmAction() {
      if (this.status == 7) {
        if (!this.recipientName || this.recipientName.trim().length < 3) {
          this.$toast.error('Name must be at least 3 characters long.');
          return;
        }
        if (!this.recipientPhone || this.recipientPhone.trim().length < 10 || isNaN(this.recipientPhone)) {
          this.$toast.error('Phone must be a valid 10-digit number.');
          return;
        }
      }

      try {
        const { data, fetchData } = useFetchData(`${this.$apiBase}/operator/change-status`);
        await fetchData({
          method: 'POST',
          body: {
            order_id: this.orderId,
            status: this.status,
            recipient_name: this.recipientName,
            recipient_phone: this.recipientPhone
          }
        });

        if (data.value) {
          this.$emit('confirmed', data.value);
        }
      } catch (error) {
        console.error("Error updating status:", error);
        this.$emit('error', error);
      }
    }
  }
};


</script>