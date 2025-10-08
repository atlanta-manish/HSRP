<template>
  <AdminLayout v-slot="{ username , stock }" @update:totalMembers="updateTotalMembers" @update:totalOperators="updateTotalOperators">
    
    <div class="max-w-7xl mx-auto p-6 space-y-8">
    
      <div class="max-w-7xl mx-auto p-6 space-y-8">
        <!-- Page Header -->
        <div  class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-700 ">Welcome <span class="text-blue-500">{{ username}}</span></h1>
            <p class="text-gray-700 mt-1">Overview of dealers, operators, and HSRP operations.</p>
          </div>
        </div>

        <!-- Metrics Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <!-- Dealers -->
          <div class="p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
            <div class="text-gray-500 text-sm">Total Memebers</div>
            <div class="mt-2 text-3xl font-bold text-indigo-600">{{ metrics.totalMembers || 0 }}</div>
            <router-link to="/admin/members" class="hover:text-gray-500 text-blue-500">View Members</router-link>

          </div>


          <!-- HSRP Issued -->
          <div class="p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
            <div class="text-gray-500 text-sm">Plates Issued</div>
            <div class="mt-2 text-3xl font-bold text-blue-600">{{ metrics.totalIssued || 0 }}</div>
          </div>

          <!-- HSRP Delivered -->
          <div class="p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
            <div class="text-gray-500 text-sm">Plates Delivered</div>
            <div class="mt-2 text-3xl font-bold text-purple-600">{{ metrics.totalDelivered || 0 }}</div>
          </div>

          <!-- Pending Plates -->
          <div class="p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
            <div class="text-gray-500 text-sm">Pending Plates</div>
            <div class="mt-2 text-3xl font-bold text-red-500">{{ metrics.totalPending || 0 }}</div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script>
import AdminLayout from '@/layout/AdminLayout.vue';

export default {
  name: 'Dashboard',
  components: { AdminLayout },
  inject: ['adminUser'],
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