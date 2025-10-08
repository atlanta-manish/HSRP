
<template>
  <DealerLayout>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-2xl font-bold text-gray-900">Daily Orders Report</h2>
          <p class="text-sm text-gray-500 mt-1">View and export your daily order statistics</p>
        </div>
        <div class="flex items-center space-x-3">
          <div class="flex items-center">
            <label for="per-page" class="text-sm font-medium text-gray-700 mr-2">Per Page:</label>
            <select 
              id="per-page"
              v-model="perPage" 
              class="block w-24 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md border border-blac-200"
            >
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
          </div>
          <ExportButtons 
            :data="exportData" 
            :columns="exportColumns" 
            fileName="daily-orders-report"
            class="ml-2"
          />
        </div>
      </div>
    <GlobalLoader v-if="isLoading" />
    <div class="overflow-x-auto shadow-md mt-4">
      <table class="w-full text-sm text-left text-gray-700 border border-gray-200">
  <thead class="bg-gray-100 text-gray-800 uppercase">
    <tr>
      <th class="px-4 py-2 border-b">Date</th>
      <th class="px-4 py-2 border-b">Number of Orders Done</th>
      <th class="px-4 py-2 border-b">Average Order Value</th>
      <th class="px-4 py-2 border-b">Earnings</th>
      <th class="px-4 py-2 border-b">Completion Rate</th>
    </tr>
  </thead>
  <tbody>
    <tr
      v-for="order in orders"
      :key="order.date"
      class="hover:bg-gray-50 transition"
    >
      <td class="px-4 py-2 border-b">{{ order.date || '-' }}</td>
      <td class="px-4 py-2 border-b">{{ order.total_orders || '-' }}</td>
      <td class="px-4 py-2 border-b">
        {{
          (order.total_charge && order.total_orders)
            ? (order.total_charge / order.total_orders).toFixed(2)
            : '-'
        }}
      </td>
      <td class="px-4 py-2 border-b">{{ order.total_charge || '-' }}</td>
      <td class="px-4 py-2 border-b">
        {{ order.completion_rate ? `${order.completion_rate}%` : '-' }}
      </td>
    </tr>
    <tr v-if="!isLoading && orders.length === 0">
      <td colspan="5" class="px-4 py-4 text-center text-gray-500">
        No orders found
      </td>
    </tr>
  </tbody>
</table>

    </div>

    <!-- Pagination -->
    <div class="mt-4 flex justify-center" v-if="lastPage > 1">
      <Pagination :currentPage="pagination.current_page" :lastPage="pagination.last_page"
      @change-page="goToPage" />
    </div>
    </div>
  </DealerLayout>
</template>

<script>
import GlobalLoader from '@/components/GlobalLoader.vue';
import { useFetchData } from '@/composables/useFetchData';
import ExportButtons from '@/components/admin/ExportButtons.vue';
import Pagination from '@/components/Pagination.vue';
import DealerLayout from '@/layout/DealerLayout.vue';

export default {
  name: 'DealerDone',
  components: { GlobalLoader, ExportButtons, Pagination, DealerLayout },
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
      pagination: {
                current_page: 1,
                last_page: 1,
                per_page: 10,
                total: 0,
            },
    };
  },
  watch: {
    perPage() {
      // Reset to first page when per page changes
      this.currentPage = 1;
      this.getOrdersDone(1);
    }
  },
  methods: {
    async getOrdersDone(page = 1) {
      this.isLoading = true;
      this.errorMessage = '';
      try {
        const { data: ordersData, fetchData } = useFetchData(
          `${this.$apiBase}/dealer/orders-done?page=${page}&per_page=${this.perPage}`
        );
        await fetchData();
        
        if (ordersData.value?.status) {
          this.orders = ordersData.value.data.data || [];
          this.pagination = {
                    current_page: ordersData.value.data.current_page,
                    last_page: ordersData.value.data.last_page,
                    per_page: ordersData.value.data.per_page,
                    total: ordersData.value.data.total,
                };
        }else{
          this.orders = [];
                this.pagination = {
                    current_page: 1,
                    last_page: 1,
                    per_page: 10,
                    total: 0,
                };
        }
      } catch (error) {
        console.error('Error fetching done orders:', error);
        this.errorMessage = 'Error fetching orders. Please try again.';
        this.orders = [];
        this.pagination = {
                    current_page: 1,
                    last_page: 1,
                    per_page: 10,
                    total: 0,
                };
      } finally {
        this.isLoading = false;
      }
    },
    goToPage(page) {
            if (page >= 1 && page <= this.pagination.last_page) {
                this.getOrdersDone(page);
            }
        },
    
    handlePageChange(page) {
      if (page < 1 || page > this.lastPage) return;
      this.currentPage = page;
      this.getOrdersDone(page);
    },
    
    back() {
      this.$emit('back');
    }
  },
  mounted() {
    this.getOrdersDone(1);
  },
  // If wrapped in <keep-alive>, refetch when reactivated
  activated() {
    this.getOrdersDone(1);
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