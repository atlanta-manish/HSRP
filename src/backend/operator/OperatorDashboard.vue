<template>
 <OperatorLayout>
    <GlobalLoader v-if="isLoading" message="Loading dashboard..." />

 
    <!-- Authorized Dashboard View -->
    <div v-else-if="authorized" class="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 class="text-2xl font-bold mb-4">Dashboard</h1>

      <div v-if="message" class="mb-4 text-green-600 font-semibold">
        {{ message }}
      </div>
     
      <p><strong>Name:</strong> {{ user.name }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Phone:</strong> {{ user.phone }}</p>
     
      
    </div>

    <!-- Unauthorized View -->
    <div v-else class="text-center mt-10 text-red-500">
      Unauthorized. Redirecting...
    </div>
  
  </OperatorLayout>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData.js.bk';
import OperatorLayout from '@/layout/OperatorLayout.vue';


export default {
  components: {
    OperatorLayout,
  },
  name: 'Dashboard',
  data() {
    return {
      user: {},
      message: '',
      isLoading: true,
      authorized: false,
    };
  },
  async created() {
    const { data, message, isLoading, authorized, fetchData, formatDate } = useFetchData(`${this.$apiBase}/operator/dashboard`);

    // Trigger the data fetching
    await fetchData();

    this.user = data.value;
    this.message = message.value;
    this.isLoading = isLoading.value;
    this.authorized = authorized.value;

    if (!this.authorized) {
      this.$auth.logout();
    }
  },
  methods: {
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleString();
    },
  },
};
</script>
