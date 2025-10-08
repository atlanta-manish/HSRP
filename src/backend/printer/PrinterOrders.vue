<template>
  <PrinterLayout>
    <template #default="{ username, statusMap }">
      <ChangeMassModal v-if="showMassModal" :selectedOrders="selectedOrders" @confirmed="handleMassConfirmed"
        @cancel="handleMassCancel" @error="handleMassError" />

      <ConfirmModal v-if="showConfirmModal" :hsrp-id="selectedHsrpId" :status="selectedStatus"
        @cancel="() => showConfirmModal = false" @confirmed="statusChangedSuccess" />

      <div class="printer-order-container mx-auto bg-white rounded-xl shadow p-6">
        <h2 class="text-2xl font-bold mb-6 text-gray-700">HSRP Orders</h2>

        <!-- Filters -->
        <div class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm">

          <labe>From :</labe>
          <input v-model="filters.from" type="date" class="border border-gray-300 rounded-md px-4 py-2 w-40" />
          <labe>To :</labe>
          <input v-model="filters.to" type="date" class="border border-gray-300 rounded-md px-4 py-2 w-40" />


          <button class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
            @click="searchOrders(1)">Search</button>
          <button class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
            @click="resetFilters">Reset</button>
          <ExportButtons :data="exportData" :columns="exportColumns" fileName="hsrp_orders" />

        </div>

        <!-- Table -->
        <div class="overflow-x-auto bg-gradient-to-br from-gray-50 via-white to-gray-100 py-8 rounded-2xl shadow-lg">
          <table class="min-w-full table-auto border border-gray-200 rounded-xl overflow-hidden">
            <thead class="bg-blue-100">
              <tr>
                <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Dealer
                  Name
                </th>

                <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Phone
                  Number
                </th>

                <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Order Id
                </th>

                <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Vehicle
                  Model</th>

                <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Vehicle
                  Category</th>

                <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Vehicle
                  Number</th>

                <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">
                  Registration
                  Date</th>

                <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Order
                  Status
                </th>

                <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Fitment
                  Date
                </th>

              </tr>
            </thead>

            <tbody>
              <tr v-for="(order, idx) in orders" :key="order.hsrp_request_id"
                class="hover:bg-blue-50 transition-colors duration-200">
                <td class="px-4 py-3 border-b">{{ order.dealer_name || '-' }}</td>
                <td class="px-4 py-3 border-b">{{ order.dealer_phone || '-' }}</td>
                <td class="px-4 py-3 border-b">{{ order.order_id || '-' }}</td>
                <td class="px-4 py-3 border-b">{{ order.vehicle_model || '-' }}</td>
                <td class="px-4 py-3 border-b">{{ $capitalize(order.vehicle_category || '-') }}</td>
                <td class="px-4 py-3 border-b">{{ $capitalize(order.vehicle_number || '-') }}</td>
                <td class="px-4 py-3 border-b">{{ formatDate(order.order_created_at) }}</td>
                <td class="px-4 py-3 border-b">
                  <span
                    class="inline-block whitespace-nowrap px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium">
                    {{ order.order_status == 11 ? statusMap[order.order_status] : '—' }}
                  </span>
                </td>



                <td class="px-4 py-3 border-b text-md">
                  {{ formatDate(order.fitment_date) }}

                </td>


              </tr>
              <tr v-if="orders.length === 0">
                <td colspan="12" class="text-center text-gray-400 py-8">No orders found.</td>
              </tr>
            </tbody>
          </table>

        </div>
        <div class="flex justify-center">
          <button id="submitAll" @click="changeMassStatus"
            class="px-4 py-2 mt-2 rounded-md bg-red-600 text-white font-semibold hover:bg-green-700 hidden">
            Update All Orders
          </button>
        </div>
        <!-- Pagination Controls -->
        <Pagination :currentPage="pagination.current_page" :lastPage="pagination.last_page" @change-page="goToPage" />




      </div>
    </template>
  </PrinterLayout>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData';
import Pagination from '@/components/Pagination.vue';
import ConfirmModal from '@/components/utility/ConfirmModal.vue';
import ExportButtons from '@/components/admin/ExportButtons.vue';
import { EyeIcon, ClipboardDocumentIcon, ClockIcon, CheckCircleIcon, CheckIcon } from '@heroicons/vue/24/outline';
import ReusableModal from '@/components/ReusableModal.vue';
import OrderProgress from '@/components/OrderProgress.vue';
import ChangeMassModal from './ChangeMassModal.vue';
import PrinterLayout from '@/layout/PrinterLayout.vue';




export default {
  name: 'OrderList',
  components: {
    PrinterLayout, Pagination, ExportButtons, ClockIcon, ClipboardDocumentIcon, CheckIcon, EyeIcon, ReusableModal, OrderProgress, ConfirmModal
    , ChangeMassModal
  },
  data() {
    return {
      selectedOrders: [],
      showMassModal: false,
      showConfirmModal: false,
      selectedHsrpId: null,
      selectedStatus: null,


      orders: [],
      filters: {
        from: '',
        to: '',

      },
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
      },
    };
  },
  created() {
    this.fetchOrders(1);
  },
  methods: {
    goToPage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.fetchOrders(page);
      }
    },
    handleMassConfirmed() {
      this.$toast.success('Status changed successfully!');

      setTimeout(() => {
        location.reload();
      }, 1200);

      this.showMassModal = false;

    },
    handleMassCancel() {
      this.showMassModal = false;
    },
    handleMassError(error) {
      this.$toast.error('Something went wrong!');

      this.showMassModal = false;
    },

    changeMassStatus() {
      this.selectedOrders = this.orders
        .filter(order => order.selected)
        .map(order => order.hsrp_request_id);

      this.showMassModal = true;
    },
    statusChangedSuccess() {
      this.$toast.success('Status changed successfully!');
      this.showConfirmModal = false;
    },
    handleSingleStatusChange(order) {
      this.selectedHsrpId = order.hsrp_request_id;
      this.selectedStatus = order.order_status;
      this.showConfirmModal = true;


    },
    async searchOrders() {
      await this.fetchOrders(1)
    },
    toggleSelectAll(event) {
      const selectAllElement = document.getElementById('submitAll');
      const isChecked = event.target.checked;

      if (isChecked) {
        selectAllElement.classList.remove('hidden');
      } else {
        selectAllElement.classList.add('hidden');
      }

      const container = event.currentTarget.closest('table');
      const checkboxes = container.querySelectorAll('.row-checkbox');

      checkboxes.forEach(checkbox => {
        checkbox.checked = isChecked;
        checkbox.dispatchEvent(new Event('change'));
      });
    },
    async fetchOrders(page = 1) {
      let params = [];

      params.push(`page=${page}`);
      params.push(`per_page=${this.pagination.per_page}`);
      const query = params.length ? `?${params.join('&')}` : '';
      const payload = {};
      payload.status = '11';
      payload.from = this.filters.from;
      payload.to = this.filters.to;
      const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/orders${query}`);
      await fetchData({ method: 'POST', body: payload });
      // Fix: handle API response structure
      if (data.value && Array.isArray(data.value.data.data)) {
        this.orders = data.value.data.data.map(order => ({ ...order, selected: false }));

        this.pagination = {
          current_page: data.value.data.current_page,
          last_page: data.value.data.last_page,
          per_page: data.value.data.per_page,
          total: data.value.data.total,
        };
      }
      else {
        this.orders = [];
        this.pagination = {
          current_page: 1,
          last_page: 1,
          per_page: 10,
          total: 0,
        };
      }
    },



    async fetchStatusOrders(page = 1) {
      // Check if all filter keys are empty
      const { from, to, status, dealers } = this.filters;
      if (!from && !to && !status && !dealers) {
        await this.fetchOrders(1);
      } else {
        try {
          const payload = {};
          if (from) payload.from = from;
          if (to) payload.to = to;
          if (status) payload.status = status;
          if (dealers) payload.dealers = dealers;
          let params = [];
          params.push(`page=${page}`);
          params.push(`per_page=${this.pagination.per_page}`);
          const query = params.length ? `?${params.join('&')}` : '';

          const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/orders/${query}`);
          await fetchData({
            method: 'POST',
            body: payload,
          });


          if (data.value && Array.isArray(data.value.data.data)) {

            this.orders = data.value.data.data
              .filter(order => order.order_status == 11 && order.order_status > 6)
              .map(order => ({ ...order, selected: false }));
            this.pagination = {
              current_page: data.value.data.current_page,
              last_page: data.value.data.last_page,
              per_page: data.value.data.per_page,
              total: data.value.data.total,
            };
          } else {
            this.orders = [];
            this.pagination = {
              current_page: 1,
              last_page: 1,
              per_page: 10,
              total: 0,
            };
          }
        } catch (error) {
          console.error("Error fetching filtered orders:", error);
        }
      }
    },
    resetFilters() {
      this.filters = {
        dealers: '',
        from: '',
        to: '',
        status: '',
      };
      this.fetchOrders(1);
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
        { label: 'Dealer Name', key: 'dealer_name' },
        { label: 'Phone Number', key: 'dealer_phone' },
        { label: 'Order Id', key: 'order_id' },
        { label: 'Vehicle Model', key: 'vehicle_model' },
        { label: 'Vehicle Category', key: 'vehicle_category' },
        { label: 'Vehicle Number', key: 'vehicle_number' },
        { label: 'Registration Date', key: 'order_created_at' },
        { label: 'Order Status', key: 'order_status' },
        { label: 'Fitment Date', key: 'fitment_date' },
      ];
    },
    exportData() {
      return this.orders.map((o, i) => ({
        index: (this.pagination.current_page - 1) * this.pagination.per_page + i + 1,
        dealer_name: o.dealer_name || '-',
        dealer_phone: o.dealer_phone || '-',
        order_id: o.order_id || '-',
        vehicle_model: o.vehicle_model || '-',
        vehicle_category: this.$capitalize(o.vehicle_category || '-'),
        vehicle_number: this.$capitalize(o.vehicle_number || '-'),
        order_created_at: this.formatDate(o.order_created_at),
        order_status: o.order_status == 11 ? 'Dispatched' : '-',
        fitment_date: this.formatDate(o.fitment_date),
      }));
    },
  }


};
</script>

<style>
.printer-order-container {
  width: 90%;
}
</style>
