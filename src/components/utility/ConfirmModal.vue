<template>
  <!-- BACKDROP -->
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <!-- MODAL BOX -->
    <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
      <h2 class="text-lg font-semibold text-gray-800 mb-4">Are you sure?</h2>
      <!-- Show input fields only when type is 'dealer' and status is '7' -->
      <div v-if="type == 'dealer' && status == '7'" class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
        <input v-model="recipientName" type="text" minlength="3" required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200 text-sm mb-3"
          placeholder="Enter recipient name" />

        <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
        <input v-model="recipientPhone" type="tel" pattern="[0-9]*" minlength="10" required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200 text-sm"
          placeholder="Enter phone number" />
      </div>

      <div class="flex justify-end space-x-4">
        <button class="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400" @click="cancelAction">
          No
        </button>
        <button class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700" @click="confirmAction">
          Yes
        </button>
      </div>
    </div>
  </div>

</template>
<script>
import { useFetchData } from '@/composables/useFetchData';

export default {
  data() {
    return {
      recipientName: '',
      recipientPhone: ''
    };
  },
  props: {
    orderId: {
      type: [String, Number]
    },
    hsrpId: {
      type: [String, Number]
    },
    status: {
      type: String,
      required: true
    },
    type: {
      type: String,
      default: 'operator',
      validator: (value) => ['dealer', 'printer'].includes(value)
    }
  },
  computed: {
    idField() {
      return this.type === 'printer' ? this.hsrpId : this.orderId;
    }
  },
  mounted() {
    console.log('ConfirmModal Props:', {
      orderId: this.orderId,
      status: this.status,
      type: this.type
    });
  },
  methods: {
    cancelAction() {
      this.$emit('cancel');
    },
    async confirmAction() {
      if (this.type == 'dealer' && this.status == '7') {
        const nameValid = this.recipientName && this.recipientName.trim().length >= 3;
        const phoneValid = this.recipientPhone && /^\d{10,}$/.test(this.recipientPhone);

        if (!nameValid || !phoneValid) {
          this.$toast.error('Valid name (min 3 characters) and phone (min 10 digits) are required.');
          return;
        }
      }

      try {
        const endpoint = this.type === 'dealer'
          ? 'dealer/orders/changeStatus'
          : 'printer/orders/changeStatus';
        const { data, fetchData  , message} = useFetchData(`${this.$apiBase}/${endpoint}`);
        await fetchData({
          body: {
            order_id: this.orderId,
            hsrp_request_id: this.hsrpId,
            status: this.status,
            recipient_name: this.recipientName,
            recipient_phone: this.recipientPhone
          }
        });
        if(message.value== 'Plate not found'){
          this.$toast.error('Plate not assigned for the order');
          return;
        }

        this.$emit('confirmed', data.value);
      } catch (error) {
        console.error("Error updating status:", error);
      }
    }
  }
};

</script>
