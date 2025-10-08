<template>
  <OperatorLayout>
    <template v-slot="{ statusMap }">
      <ConfirmModal v-if="showConfirmModal" :order-id="selectedOrderId" :status="selectedStatus"
        @confirmed="handleStatusConfirmed" @error="handleStatusError" @close="handleClose" />


      <takeImageModal v-if="showImageModal" :order_id="selectedOrderId" @close="handleImageClose"
        @complete="handleImageComplete" />

      <div class="w-lg mx-auto bg-white rounded-xl shadow p-6">
        <h2 class="text-2xl font-bold mb-6 text-gray-700">HSRP Orders</h2>

        <!-- Filters -->
        <div class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm">
          <input v-model="filters.from" type="date" class="border border-gray-300 rounded-md px-4 py-2 w-40" />
          <input v-model="filters.to" type="date" class="border border-gray-300 rounded-md px-4 py-2 w-40" />

          <select v-model="filters.status" class="border border-gray-300 rounded-md px-4 py-2 w-44">
            <option value="">All</option>
            <option value="7">{{ statusMap[7] }}</option>
            <option value="9">{{ statusMap[9] }}</option>
            <option value="10">{{ statusMap[10] }}</option>
            <option value="11">{{ statusMap[11] }}</option>
            <option value="12">{{ statusMap[12] }}</option>
          </select>

          <input v-model="filters.order_id" type="text" class="border border-gray-300 rounded-md px-1 py-2 w-48"
            placeholder="Enter Order ID" />

          <button class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
            @click="fetchOrders(1)">
            Search
          </button>
          <button class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
            @click="resetFilters">
            Reset
          </button>

          <ExportButtons :data="exportData" :columns="exportColumns" fileName="hsrp_orders" />
        </div>

        <!-- 💻 Desktop Table View -->
        <div
          class="hidden md:block overflow-x-auto bg-gradient-to-br from-gray-50 via-white to-gray-100 py-8 rounded-2xl shadow-lg">
          <table class="min-w-full table-auto border border-gray-200 rounded-xl overflow-hidden">
            <thead class="bg-blue-200">
              <tr>
                <th class="px-4 py-3 border-b text-sm font-semibold text-center w-12">
                  <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" />
                </th>
                <th class="px-4 py-3 border-b text-sm font-semibold text-left">Customer</th>
                <th class="px-4 py-3 border-b text-sm font-semibold text-left">Order ID</th>
                <th class="px-4 py-3 border-b text-sm font-semibold text-left">Phone Number</th>
                <th class="px-4 py-3 border-b text-sm font-semibold text-left">Vehicle Type</th>
                <th class="px-4 py-3 border-b text-sm font-semibold text-left">Vehicle Number</th>
                <th class="px-4 py-3 border-b text-sm font-semibold text-left">Registration Date</th>
                <th class="px-4 py-3 border-b text-sm font-semibold text-left">Scheduled Time</th>
                <th class="px-4 py-3 border-b text-sm font-semibold text-left">Order Status</th>
                <th class="px-4 py-3 border-b text-sm font-semibold text-left">Fitment Date</th>
                <th class="px-4 py-3 border-b text-sm font-semibold text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(order, idx) in orders" :key="order.hsrp_request_id" :class="[
                idx % 2 === 0 ? 'bg-white' : 'bg-gray-200',
                'hover:-translate-y-1 hover:shadow-lg hover:bg-blue-100 transition duration-200'
              ]">
                <td class="px-4 py-3 border-b text-center">
                  <input type="checkbox" v-model="selectedOrders" :value="order.id" @change="updateSelectAll" />
                </td>
                <td class="px-4 py-3 border-b">{{ order.user_name || '-' }}</td>
                <td class="px-4 py-3 border-b">{{ order.order_id || '-' }}</td>
                <td class="px-4 py-3 border-b">{{ order.user_phone || '-' }}</td>
                <td class="px-4 py-3 border-b">{{ order.vehicle_type || '-' }}</td>
                <td class="px-4 py-3 border-b">{{ $capitalize(order.vehicle_number || '-') }}</td>
                <td class="px-4 py-3 border-b">{{ formatDate(order.order_created_at) }}</td>
                <td class="px-4 py-3 border-b text-xs">{{ order.slot_time }}</td>
                <td class="px-4 py-3 border-b">
                  <template v-if="order.order_status == 8">
                    <span
                      class="inline-flex items-center whitespace-nowrap bg-green-100 text-green-600 text-xs font-bold px-3 py-1 rounded-full">
                      {{ statusMap[8] }}
                    </span>
                  </template>

                  <template v-else-if="order.order_status == 11">
                    <button @click="() => { order.order_status = 7; handleSingleStatusChange(order); }"
                      class="inline-flex items-center whitespace-nowrap bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded-full shadow">
                      Receive
                    </button>
                  </template>

                  <template v-else>
                    <span v-if="order.order_status == 7"
                      class="inline-flex items-center whitespace-nowrap bg-yellow-100 text-yellow-800 px-3 py-1 text-xs font-semibold rounded-full">
                      {{ statusMap[7] }}
                    </span>

                    <span v-else-if="order.order_status == 10"
                      class="inline-flex items-center whitespace-nowrap bg-red-100 text-red-800 px-3 py-1 text-xs font-semibold rounded-full">
                      {{ statusMap[10] }}
                    </span>

                    <span v-else-if="order.order_status == 12"
                      class="inline-flex items-center whitespace-nowrap bg-blue-100 text-blue-800 px-3 py-1 text-xs font-semibold rounded-full">
                      {{ statusMap[12] }}
                    </span>

                    <span v-else
                      class="inline-flex items-center whitespace-nowrap bg-gray-100 text-gray-600 px-3 py-1 text-xs font-semibold rounded-full">
                      —
                    </span>
                  </template>
                </td>

                <td class="px-4 py-3 border-b" :class="order.fitment_date?'':'text-xs'">{{ order.fitment_date?formatDate(order.fitment_date) :"Not Applicable" }}</td>
                <td class="px-4 py-3 border-b">
                  <ArrowUpOnSquareIcon v-if="order.order_status !== '8'" @click="openImageModal(order.order_id)"
                    class="w-5 h-5 text-blue-600 cursor-pointer" />
                  <CheckIcon v-else class="w-6 h-6 text-green-600" />
                </td>
              </tr>
              <tr v-if="orders.length === 0">
                <td colspan="12" class="text-center text-gray-400 py-8">No orders found.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 📱 Mobile Cards View -->
        <div class="md:hidden space-y-4">
          <div v-for="order in orders" :key="order.hsrp_request_id"
            class="bg-white rounded-xl shadow p-4 border border-gray-200">
            <!-- Header -->
            <div class="flex justify-between items-center">
              <div>
                <p class="text-sm font-semibold text-gray-700">{{ order.user_name || '-' }}</p>
                <p class="text-xs text-gray-500">Order ID: {{ order.order_id || '-' }}</p>
              </div>
              <input type="checkbox" v-model="selectedOrders" :value="order.id" @change="updateSelectAll" />
            </div>

            <!-- Info Rows -->
            <div class="mt-2 text-sm text-gray-600">
              📞 {{ order.user_phone || '-' }}<br />
              🚗 {{ order.vehicle_type || '-' }} — {{ $capitalize(order.vehicle_number || '-') }}<br />
              📅 Registered: {{ formatDate(order.order_created_at) }}<br />
              ⏰ Scheduled: {{ order.slot_time }}
            </div>

            <!-- Status Badge -->
            <div class="mt-2">
              <template v-if="order.order_status == 8">
                <span class="bg-green-100 text-green-600 text-xs font-bold px-3 py-1 rounded-full">
                  {{ statusMap[8] }}
                </span>
              </template>
              <template v-else-if="order.order_status == 11">
                <button @click="() => { order.order_status = 7; handleSingleStatusChange(order); }"
                  class="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded-full shadow">
                  Received
                </button>
              </template>
              <template v-else>
                <span v-if="order.order_status == 7"
                  class="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">
                  {{ statusMap[7] }}
                </span>
                <span v-else-if="order.order_status == 10"
                  class="bg-red-100 text-red-800 text-xs font-semibold px-3 py-1 rounded-full">
                  {{ statusMap[10] }}
                </span>
                <span v-else-if="order.order_status == 12"
                  class="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                  {{ statusMap[12] }}
                </span>
                <span v-else class="bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1 rounded-full">
                  —
                </span>
              </template>
            </div>

            <!-- Footer -->
            <div class="flex justify-between items-center pt-2 border-t mt-2 text-sm text-gray-600">
              🔧 Fitment: {{ formatDate(order.fitment_date) }}
              <ArrowUpOnSquareIcon v-if="order.order_status !== '8'" @click="openImageModal(order.order_id)"
                class="w-5 h-5 text-blue-600 cursor-pointer" />
              <CheckIcon v-else class="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div v-if="orders.length === 0" class="text-center text-gray-400 py-8">No orders found.</div>
        </div>

        <div class="flex justify-center">
          <button id="submitAll" @click="changeMassStatus"
            class="px-4 py-2 mt-2 rounded-md bg-red-600 text-white font-semibold hover:bg-green-700 hidden">
            Update All Orders
          </button>
        </div>

        <!-- Reschedule Button -->
        <div v-if="selectedOrders.length > 0" class="mt-4">
          <button @click="navigateToReschedule"
            class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Reschedule Selected ({{ selectedOrders.length }})
          </button>
        </div>

        <!-- Pagination Controls -->
        <Pagination :currentPage="pagination.current_page" :lastPage="pagination.last_page" @change-page="goToPage" />
      </div>
    </template>
  </OperatorLayout>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData';
import Pagination from '@/components/Pagination.vue';
import ExportButtons from '@/components/admin/ExportButtons.vue';
import { EyeIcon, CheckIcon } from '@heroicons/vue/24/outline';
import { ArrowUpOnSquareIcon } from '@heroicons/vue/24/outline';
import ReusableModal from '@/components/ReusableModal.vue';
import takeImageModal from './takeImageModal.vue';
import OrderProgress from '@/components/OrderProgress.vue';
import ConfirmModal from '@/backend/operator/ConfirmModal.vue';
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
import OperatorLayout from '@/layout/OperatorLayout.vue';


export default {
  name: 'OrderList',
  components: { OperatorLayout, flatPickr, Pagination, ExportButtons, ReusableModal, OrderProgress, takeImageModal, ConfirmModal, ArrowUpOnSquareIcon, CheckIcon, EyeIcon },
  data() {
    return {
      isLoading: false,
      selectAll: false,
      selectedOrders: [],
      selectedStatus: '',
      selectedOrderId: null,
      showConfirmModal: false,
      showImageModal: false,
      flatpickrConfig: {
        enableTime: true,
        dateFormat: "Y-m-d H:i",
        minDate: "today"
      },
      orders: [],
      filters: {
        search: '',
        from: '',
        to: '',
        vehicleCategory: '',
        status: '',
      },
      pagination: {
        current_page: 1,
        last_page: 10,
        per_page: 10,
        total: 0,
      }

    };
  },
  created() {

    this.fetchOrders(1);
  },
  methods: {
    toggleSelectAll() {
      if (this.selectAll) {
        this.selectedOrders = this.orders.map(order => order.id);
      } else {
        this.selectedOrders = [];
      }
    },
    updateSelectAll() {
      this.selectAll = this.selectedOrders.length === this.orders.length;
    },
    navigateToReschedule() {
      const selectedOrdersData = this.orders.filter(order =>
        this.selectedOrders.includes(order.id)
      );

      sessionStorage.setItem('selectedOrdersForReschedule', JSON.stringify(selectedOrdersData));

      this.$router.push({
        name: 'OrderReschedule',
      });
    },
    handleStatusConfirmed(response) {
      this.showConfirmModal = false;
      this.$toast.success("Status updated successfully!");
      this.fetchOrders(1);
    },
    handleStatusError(error) {
      this.showConfirmModal = false;
      this.$toast.error("Failed to update status. Please try again.");
    },
    handleClose() {
      this.showConfirmModal = false;
      this.fetchOrders(1);
    },
    handleSingleStatusChange(order) {
      this.selectedOrderId = order.order_id;
      this.selectedStatus = order.order_status;
      this.showConfirmModal = true;
    },
    handleImageClose() {
      this.showImageModal = false;
    },
    handleImageComplete() {
      this.showImageModal = false;
      this.$toast.success('Order completed successfully');

      this.fetchOrders(1);

    },
    async fetchOrders(page = 1) {
      this.isLoading = true;
      
      // Prepare query parameters
      const params = new URLSearchParams();
      params.append('page', page);
      params.append('per_page', this.pagination.per_page);
      
      // Add filters if they exist
      const { from, to, status, order_id } = this.filters;
      if (from) params.append('from', from);
      if (to) params.append('to', to);
      if (status) params.append('status', status);
      if (order_id) params.append('order_id', order_id);
      
      const query = params.toString() ? `?${params.toString()}` : '';
      
      try {
        const { data, fetchData } = useFetchData(`${this.$apiBase}/operator/orders${query}`);
        await fetchData();

        if (data?.value?.data) {
          const response = data.value.data;
          this.orders = Array.isArray(response.data) 
            ? response.data.map(order => ({ ...order, selected: false }))
            : [];
            
          // Update pagination
      
            this.pagination = {
              current_page: response.current_page || 1,
              last_page: response.last_page ,
              per_page: response.per_page || 10,
              total: response.total || 0
            };
          
        } else {
          this.orders = [];
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
        this.orders = [];
        this.$toast.error('Failed to fetch orders. Please try again.');
      } finally {
        this.isLoading = false;
      }
    },
    goToPage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.fetchOrders(page);
      }
    },
    resetFilters() {
      this.filters = {
        search: '',
        from: '',
        to: '',
        vehicleCategory: '',
        status: '',
        order_id: ''
      };
      this.fetchOrders(1);
    },
    openImageModal(data) {
      this.selectedOrderId = data;
      this.showImageModal = true;
    },
    formatDate(dateStr) {
      if (!dateStr) return '-';
      return new Date(dateStr).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    },
  },
  computed: {
    exportColumns() {
      return [
        { label: '#', key: 'index' },
        { label: 'Reg. No.', key: 'registration_number' },
        { label: 'Owner', key: 'name' },
        { label: 'Phone', key: 'phone' },
        { label: 'Chassis', key: 'chassis_number' },
        { label: 'Vehicle Type', key: 'vehicle_type' },
        { label: 'Vehicle Category', key: 'vehicle_category' },
        { label: 'Registered', key: 'request_created_at' },
        { label: 'Status', key: 'order_status' },
        { label: 'Location', key: 'city' },
      ];
    },
    exportData() {
      return this.orders.map((o, i) => ({
        index: (this.pagination.current_page - 1) * this.pagination.per_page + i + 1,
        registration_number: o.registration_number,
        name: o.name,
        phone: o.phone,
        chassis_number: o.chassis_number,
        vehicle_type: o.vehicle_type,
        vehicle_category: o.vehicle_category,
        request_created_at: this.formatDate(o.request_created_at),
        order_status: o.order_status,
        dealer_id: o.dealer_id,
        city: o.city,
      }));
    },
  },
};
</script>
