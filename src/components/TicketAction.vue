<template>
  <div class="bg-white rounded-xl shadow-2xl p-6 w-full ">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-xl font-bold text-gray-800">Ticket Action</h3>
      <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <div class="bg-blue-50 p-4 rounded-lg mb-4">
      <p class="text-sm text-blue-800"><span class="font-semibold">Ticket ID:</span> {{ ticket.ticket_id }}</p>
      <p class="text-base font-medium text-blue-900 mt-1">{{ ticket.title }}</p>
    </div>

    <form @submit.prevent="submit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
        <select v-model="ticket.status" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500">
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="rejected">Rejected</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Priority</label>
        <select v-model="ticket.priority" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
        <textarea v-model="ticket.remarks" rows="5" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Add your remarks here..."></textarea>
      </div>

      <div class="flex justify-center space-x-3 pt-2">
        <button type="button" @click="$emit('close')" class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">Cancel</button>
        <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Submit</button>
      </div>
    </form>
  </div>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData';

export default {
  name: 'TicketAction',
  props: {
    ticket: {
      type: Object,
      required: true
    }
  },
  methods: {
    async submit() {
      this.$emit('loading', true);
      try {
        const { data, fetchData } = useFetchData(`${this.$apiBase}/support/ticket-action`);
        await fetchData({
          method: 'POST',
          body: {
            id: this.ticket.id,
            status: this.ticket.status,
            priority: this.ticket.priority,
            remarks: this.ticket.remarks
          }
        });
        if (data.value.status) {
          this.$toast.success("Ticket action submitted successfully!")
          this.$emit('submitted');
        }
      } catch (err) {
        this.$toast.error("Failed to submit ticket action.")
        this.$emit('error');
      } finally {
        this.$emit('loading', false);
      }
    }
  }
};
</script>
