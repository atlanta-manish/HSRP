<template>
  <OemLayout>

    <div class="max-w-7xl mx-auto p-6 space-y-8">
    
      <div class="max-w-7xl mx-auto p-6 space-y-8">
        <!-- Page Header -->
        <div  class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-700 ">Welcome <span class="text-blue-500">{{ username}}</span></h1>
            <p class="text-gray-700 mt-1">OEM Dashboard</p>
          </div>
        </div>

      
      </div>
      <!-- ...rest of your template... -->
    </div>
  </OemLayout>
</template>

<script>
import OemLayout from '@/layout/OemLayout.vue';
export default {
  name: 'Dashboard',
  components: { OemLayout },
  data() {
    return {
      metrics: {
        totalMembers: 0,
        totalOperators: 0,
        totalIssued: 0,
        totalDelivered: 0,
        totalPending: 0,
      },
      isLoading: true,
    };
  },
  methods: {
    updateTotalMembers(count) {
      this.metrics.totalMembers = count;
    },
    updateTotalOperators(count) {
      this.metrics.totalOperators = count;
    }
  },
};
</script>