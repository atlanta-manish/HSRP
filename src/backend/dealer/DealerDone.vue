<template>
  <div>
    <button @click="back" class="mb-4 px-4 py-2 bg-gray-200 rounded">Back</button>
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold">Orders Done</h2>
      <div class="flex gap-2">
        <div class="flex items-center">
          <span>Per Page:</span>
          <select v-model="perPage" class="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ml-2">
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
        </div>

        <ExportButtons :data="exportData" :columns="exportColumns" fileName="orders_done" />
      </div>
    </div>
    <GlobalLoader v-if="isLoading" />
    <div class="overflow-x-auto rounded-lg shadow-md mt-4">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-800">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
              Date
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
              Number of Orders Done
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
              Average Order Value
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
              Earnings
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
              Completion Rate
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="order in orders" :key="order.date" class="hover:bg-gray-50 transition-colors">
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ order.date || '-' }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ order.total_orders || '-' }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ (order.total_charge && order.total_orders) ? (order.total_charge / order.total_orders).toFixed(2) : '-' }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ order.total_charge || '-' }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ order.completion_rate ? `${order.completion_rate}%` : '-' }}
            </td>
          </tr>
          <tr v-if="!isLoading && orders.length === 0">
            <td colspan="5" class="px-6 py-4 text-center text-gray-500">
              No orders found
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="mt-4 flex justify-center" v-if="lastPage > 1">
      <Pagination 
        :current-page="currentPage" 
        :last-page="lastPage"
        @change-page="handlePageChange"
      />
    </div>
  </div>
</template>

<script>
import GlobalLoader from '@/components/GlobalLoader.vue';
import { useFetchData } from '@/composables/useFetchData';
import ExportButtons from '@/components/admin/ExportButtons.vue';
import Pagination from '@/components/Pagination.vue';

export default {
  name: 'DealerDone',
  components: { GlobalLoader, ExportButtons, Pagination },
  emits: ['back'],
  data() {
    return {
      orders: [],
      isLoading: false,
      errorMessage: '',
      // Pagination
      currentPage: 1,
      lastPage: 10,
      perPage: 10,
      totalItems: 0,
    };
  },
  watch: {
    perPage() {
      // Reset to first page when per page changes
      this.currentPage = 1;
      this.getOrdersDone();
    }
  },
  methods: {
    async getOrdersDone() {
      this.isLoading = true;
      this.errorMessage = '';
      try {
        const { data: ordersData, fetchData } = useFetchData(
          `${this.$apiBase}/dealer/orders-done?page=${this.currentPage}&per_page=${this.perPage}`
        );
        await fetchData();
        
        if (ordersData.value?.status) {
          this.orders = ordersData.value.data || [];
        }
      } catch (error) {
        console.error('Error fetching done orders:', error);
        this.errorMessage = 'Error fetching orders. Please try again.';
        this.orders = [];
      } finally {
        this.isLoading = false;
      }
    },
    
    handlePageChange(page) {
      if (page < 1 || page > this.lastPage) return;
      this.currentPage = page;
      this.getOrdersDone();
    },
    
    back() {
      this.$emit('back');
    }
  },
  mounted() {
    this.getOrdersDone();
  },
  // If wrapped in <keep-alive>, refetch when reactivated
  activated() {
    this.getOrdersDone();
  },
  computed: {
    apiBase() {
      return this.$apiBase;
    },
    exportColumns() {
      return [
        { label: 'Date', key: 'date' },
        { label: 'Number of Orders', key: 'total_orders' },
        { label: 'Average Order Value', key: 'average_order_value' },
        { label: 'Earnings', key: 'total_charge' },
        { label: 'Completion Rate (%)', key: 'completion_rate' },
      ];
    },

    exportData() {
      return this.orders.map((order) => ({
        date: order.date || '-',
        total_orders: order.total_orders || 0,
        average_order_value:
          order.total_charge && order.total_orders
            ? (order.total_charge / order.total_orders).toFixed(2)
            : '0.00',
        total_charge: order.total_charge || '0.00',
        completion_rate: order.completion_rate || '0.00',
      }));
    }

  }
};
</script>