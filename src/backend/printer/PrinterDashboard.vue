<template>
  <PrinterLayout>
    <template v-slot="{ statusMap }">



      <GlobalLoader v-if="isLoading" message="Loading dashboard..." />

      <ChangeMassModal v-if="showMassModal" :selectedOrders="selectedOrders" @confirmed="handleMassConfirmed"
        @cancel="handleMassCancel" @error="handleMassError" />

      <ConfirmModal v-if="showConfirmModal" :hsrp-id="selectedHsrpId" :status="selectedStatus"
        @cancel="cancelConfirmModal" @confirmed="statusChangedSuccess" />

      <div class="printer-order-container mx-auto bg-white rounded-xl shadow p-6 mt-10">
        <h2 class="text-2xl font-bold mb-6 text-gray-700">HSRP Orders</h2>

        <!-- Filters -->
        <div class="flex flex-wrap items-center gap-3 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm text-sm">
          <label>Dealers:</label>
          <select v-model="filters.dealers" class="border border-gray-300 rounded-md px-4 py-2 w-40">
            <option value="" selected>All Dealers</option>
            <option v-for="[id, name] in Object.entries(dealers)" :key="id" :value="id">
              {{ name }}
            </option>
          </select>

          <labe>From :</labe>
          <input v-model="filters.from" type="date" class="border border-gray-300 rounded-md px-4 py-2 w-40" />
          <labe>To :</labe>
          <input v-model="filters.to" type="date" class="border border-gray-300 rounded-md px-4 py-2 w-40" />
          <select v-model="filters.status" class="border border-gray-300 rounded-md px-4 py-2 w-44">
            <option value="">All Status</option>
            <option v-for="(label, code) in statusMap" v-if="!['8', '11'].includes(code)" :key="code" :value="code">
              {{ label }}
            </option>
          </select>

          <BaseSelect v-model="filters.type" :options="typeOptions" placeholder="Select Type" label="" />

          <button class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
            @click="searchOrders(1)">Search</button>
          <button class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
            @click="resetFilters">Reset</button>
          <ExportButtons :data="exportData" :columns="exportColumns" fileName="hsrp orders" />

        </div>

        <!-- Table -->
        <div class="overflow-x-auto bg-transparent py-8 shadow-lg p-2 rounded-2xl">
          <table class="w-full table-auto border border-gray-200  overflow-hidden text-sm rounded-xl">
            <thead class="bg-blue-100">
              <tr>
                <!-- Select All with original label styling -->
                <th class="px-2 py-1 border-b text-center">
                  <label class="flex flex-col items-center gap-1">
                    <span class="text-xs">All</span>
                    <input type="checkbox"
                      class="scale-200 accent-blue-600 rounded border-4 border-blue-400 shadow focus:ring-2 focus:ring-blue-300 transition-all duration-150 cursor-pointer"
                      @change="toggleSelectAll" />
                  </label>
                </th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Order ID</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Plate ID</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Dealer</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Phone</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Category</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Model</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Number</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Vehicle Type</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Fuel Type</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Vehicle Class</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Reg. Date</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-left">Fitment Date</th>
                <th class="px-2 py-1 border-b font-semibold text-gray-700 text-center">Status</th>

              </tr>
            </thead>
            <tbody>
              <tr v-for="(order, idx) in orders" :key="order.hsrp_request_id" :class="[
                idx % 2 === 0 ? 'bg-white' : 'bg-gray-200', // zebra striping
                'group transform transition-all duration-200',
                'hover:-translate-y-1 hover:shadow-lg hover:bg-blue-100',
                new Date(order.order_apply_at).getTime() > Date.now() - 3600000 ? 'bg-yellow-50' : ''
              ]">

                <!-- Row checkbox -->
                <td class="px-2 py-1 border-b text-center">
                  <input type="checkbox" v-if="order.order_status == '12'"
                    class="scale-150 accent-green-600 rounded border-2 border-green-400 focus:ring-1 focus:ring-green-300 transition-all duration-150 cursor-pointer row-checkbox"
                    :checked="order.selected" @change="order.selected = $event.target.checked" />
                </td>
                <td class="px-2 py-1 border-b">{{ order.order_id || '-' }}</td>
                <td class="px-2 py-1 border-b">
                  <div class="flex gap-2 flex-wrap">
                    <div v-for="(plate, index) in order.plate_id" :key="index"
                      class="bg-blue-50 text-xs font-medium px-2 py-1 rounded shadow">
                      {{ plate }}
                    </div>
                    <div v-if="!order.plate_id || order.plate_id.length === 0" class="text-gray-400">-</div>
                  </div>
                </td>

                <td class="px-2 py-1 border-b">{{ order.dealer_name || '-' }}</td>
                <td class="px-2 py-1 border-b">{{ order.dealer_phone || '-' }}</td>
                <td class="px-2 py-1 border-b">{{ $capitalize(order.vehicle_category || '-') }}</td>
                <td class="px-2 py-1 border-b">{{ $capitalize(order.vehicle_model || '-') }}</td>
                <td class="px-2 py-1 border-b">{{ $capitalize(order.vehicle_number || '-') }}</td>
                <td class="px-2 py-1 border-b">{{ order.vehicle_type || '-' }}</td>
                <td class="px-2 py-1 border-b">{{ order.fuel_type || '-' }}</td>
                <td class="px-2 py-1 border-b">{{ order.vehicle_class || '-' }}</td>
                <td class="px-2 py-1 border-b">{{ formatDate(order.order_created_at) }}</td>
                <td class="px-2 py-1 border-b">{{ formatDate(order.fitment_date) }}</td>
                <td class="px-2 py-1 border-b text-xs">
                  <small>{{ new Date(order.order_apply_at).getTime() > Date.now() - 3600000 ? 'Cancel Period' : ""
                    }}</small>
                  <div v-if="order.order_status == 12">
                    <button @click="order.order_status = 11; handleSingleStatusChange(order)"
                      class="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-xs">
                      Dispatch
                    </button>
                  </div>
                  <div v-else>
                    <span>{{ statusMap[order.order_status] || '—' }}</span>
                  </div>
                </td>


              </tr>
              <tr v-if="orders.length === 0">
                <td colspan="14" class="text-center text-gray-400 py-4 text-xs">No records found.</td>
              </tr>
            </tbody>
          </table>

        </div>
        <div class="flex justify-center">
          <button id="submitAll" @click="changeMassStatus"
            class="px-4 py-2 mt-2 rounded-md bg-red-600 text-white font-semibold hover:bg-green-700 hidden">
            Update All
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
import BaseSelect from '@/components/BaseSelect.vue';


export default {
  components: {
    PrinterLayout,
    Pagination,
    BaseSelect,
    ExportButtons,
    ClockIcon,
    ClipboardDocumentIcon,
    CheckIcon,
    EyeIcon,
    ReusableModal,
    OrderProgress,
    ConfirmModal,
    ChangeMassModal
  },
  name: 'Dashboard',
  data() {
    return {
      typeOptions: {
        dealer: 'Dealer',
        client: 'Client',
        all: 'All'
      },
      dealers: [],
      user: {},
      message: '',
      isLoading: true,
      authorized: false,
      selectedOrders: [],
      showMassModal: false,
      showConfirmModal: false,
      selectedHsrpId: null,
      selectedStatus: null,
      orders: [],
      filters: {
        dealers: '',
        search: '',
        from: '',
        to: '',
        vehicleCategory: '',
        type: '',
        status: '',
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 5,
        total: 0,
      },
    };
  },
  async created() {
    this.isLoading = true;
    const { data, message, isLoading, authorized, fetchData } = useFetchData(`${this.$apiBase}/printer/dashboard`);

    await fetchData();

    this.user = data.value?.data?.user || {};
    this.dealers = data.value?.data?.dealers || {};
    this.message = data.value?.data?.message || message.value || '';
    this.isLoading = isLoading.value;
    this.authorized = authorized.value;
    console.log(this.dealers, 'dealers');
    if (this.authorized) {
      await this.fetchOrders(1);
    } else {
      this.$auth.logout();
    }
  },
  methods: {
    goToPage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.fetchStatusOrders(page);
      }
    },
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleString();
    },
    handleMassConfirmed() {
      this.$toast.success("Status changed successfully!");
      this.showMassModal = false;

      // Reload after a short delay
      setTimeout(() => {
        this.fetchOrders(1);
        this.$el.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => cb.checked = false);

      }, 100);

    },
    handleMassCancel() {
      this.showMassModal = false;
    },
    handleMassError(error) {
      this.$toast.error("Something went wrong!");
      this.showMassModal = false;
    },

    changeMassStatus() {
      this.selectedOrders = this.orders
        .filter(order => order.selected)
        .map(order => order.hsrp_request_id);

      this.showMassModal = true;
    },
    statusChangedSuccess() {
      this.$toast.success("Status changed successfully!");
      this.showConfirmModal = false;
      this.fetchOrders(this.pagination.current_page);
    },
    handleSingleStatusChange(order) {
      this.selectedHsrpId = order.hsrp_request_id;
      this.selectedStatus = order.order_status;
      this.showConfirmModal = true;


    },
    async searchOrders() {
      await this.fetchStatusOrders()
    },
    cancelConfirmModal() {
      this.showConfirmModal = false;
      this.fetchOrders(this.pagination.current_page);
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
      const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/orders${query}`);
      await fetchData({ method: 'POST', body: { dashboard: true } });
      // Fix: handle API response structure
      if (data.value && Array.isArray(data.value.data.data)) {
        this.orders = data.value.data.data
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
    },
    getFilteredStatusMap(statusMap) {
      statusMap = JSON.parse(JSON.stringify(statusMap));
      const exclude = [8, 11];
      return Object.fromEntries(
        Object.entries(statusMap).filter(([key]) => !exclude.includes(Number(key)))
      );
    },
    async fetchStatusOrders(page = 1) {
      // Check if all filter keys are empty
      const { from, to, status, dealers, type } = this.filters;
      if (!from && !to && !status && !dealers && !type) {
        await this.fetchOrders(page);
      } else {
        try {
          let params = [];
          params.push(`page=${page}`);
          params.push(`per_page=${this.pagination.per_page}`);
          const query = params.length ? `?${params.join('&')}` : '';
          const token = localStorage.getItem('token');
          const payload = {};
          if (from) payload.from = from;
          if (to) payload.to = to;
          if (status) payload.status = status;
          if (dealers) payload.dealers = dealers;
          if (type) payload.type = type;
          payload.dashboard = true;

          const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/orders${query}`);
          await fetchData({
            method: 'POST',
            body: payload,
            headers: {
              Authorization: `Bearer ${token}`
            }
          });

          if (data.value && Array.isArray(data.value.data.data)) {
            this.orders = data.value.data.data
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
        type: '',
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
        { label: 'Order ID', key: 'order_id' },
        { label: 'Plate ID', key: 'plate_id' },
        { label: 'Dealer Name', key: 'dealer_name' },
        { label: 'Phone Number', key: 'dealer_phone' },
        { label: 'Vehicle Category', key: 'vehicle_category' },
        { label: 'Vehicle Model', key: 'vehicle_model' },
        { label: 'Vehicle Number', key: 'vehicle_number' },
        { label: 'Vehicle Type', key: 'vehicle_type' },
        { label: 'Fuel Type', key: 'fuel_type' },
        { label: 'Vehicle Class', key: 'vehicle_class' },
        { label: 'Registration Date', key: 'order_created_at' },
        { label: 'Fitment Date', key: 'fitment_date' },
        { label: 'Status', key: 'order_status' }
      ];
    },

    exportData() {
      return this.orders.map((o, i) => ({
        index: (this.pagination?.current_page - 1 || 0) * (this.pagination?.per_page || 0) + i + 1,
        order_id: o.order_id || '-',
        plate_id: o.plate_id || '-',
        dealer_name: o.dealer_name || '-',
        dealer_phone: o.dealer_phone || '-',
        vehicle_category: this.$capitalize(o.vehicle_category || '-'),
        vehicle_model: this.$capitalize(o.vehicle_model || '-'),
        vehicle_number: this.$capitalize(o.vehicle_number || '-'),
        vehicle_type: o.vehicle_type || '-',
        fuel_type: o.fuel_type || '-',
        vehicle_class: o.vehicle_class || '-',
        order_created_at: this.formatDate(o.order_created_at),
        fitment_date: this.formatDate(o.fitment_date),
        order_status: o.order_status == 12
          ? 'Pending'
          : (o.order_status == 11 ? 'Dispatched' : '—'),
      }));
    }


  }


};
</script>

<style>
.printer-order-container {
  width: 90vw !important;
}
</style>