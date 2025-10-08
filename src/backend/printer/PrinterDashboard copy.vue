<template>
  <PrinterLayout>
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

    <ChangeMassModal v-if="showMassModal" :selectedOrders="selectedOrders" @confirmed="handleMassConfirmed"
      @cancel="handleMassCancel" @error="handleMassError" />

    <ConfirmModal v-if="showConfirmModal" :hsrp-id="selectedHsrpId" :status="selectedStatus"
      @cancel="() => showConfirmModal = false" @confirmed="statusChangedSuccess" />

    <div class="printer-order-container mx-auto bg-white rounded-xl shadow p-6 mt-20">
      <h2 class="text-2xl font-bold mb-6 text-gray-700">HSRP Orders</h2>

      <!-- Filters -->
      <div class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm">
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
          <option value="">All status</option>
          <option value="7">Pending</option>
       
          <option value="9">Rescheduled</option>
          <option value="10">Cancelled</option>
          <option value="12">Print Initiated</option>
       

        </select>

        <button class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
          @click="searchOrders(1)">Search</button>
        <button class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
          @click="resetFilters">Reset</button>
        <ExportButtons :data="exportData" :columns="exportColumns" fileName="hsrp_orders" />

      </div>

      <!-- Table -->
      <div class="overflow-x-auto bg-gradient-to-br from-gray-50 via-white to-gray-100 py-8 rounded-2xl shadow-lg">
        <table class="min-w-full table-auto border border-gray-200 rounded-xl overflow-hidden">
          <thead class="bg-gray-300">
            <tr>
              <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Dealer</th>

              <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Phone</th>


              <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Category
              </th>

              <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Model
              </th>

              <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Number</th>

              <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Reg. Date
              </th>

              <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Status</th>



              <th class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left">Fitment</th>

              <th class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-center">
                <label class="flex flex-col items-center gap-1">
                  <span>All</span>
                  <input type="checkbox"
                    class="scale-200 accent-blue-600 rounded border-4 border-blue-400 shadow focus:ring-2 focus:ring-blue-300 transition-all duration-150 cursor-pointer"
                    @change="toggleSelectAll" />
                </label>
              </th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(order, idx) in orders" :key="order.hsrp_request_id"
              class="hover:bg-blue-50 transition-colors duration-200">
              <td class="px-4 py-3 border-b">{{ order.dealer_name || '-' }}</td>
              <td class="px-4 py-3 border-b">{{ order.dealer_phone || '-' }}</td>
              <td class="px-4 py-3 border-b">{{ $capitalize(order.vehicle_category || '-') }}</td>
              <td class="px-4 py-3 border-b">{{ $capitalize(order.vehicle_model || '-') }}</td>
              <td class="px-4 py-3 border-b">{{ $capitalize(order.vehicle_number || '-') }}</td>
              <td class="px-4 py-3 border-b">{{ formatDate(order.order_created_at) }}</td>
              <td class="px-4 py-3 border-b">
                <select v-model="order.order_status" class="border border-gray-300 rounded-md  py-2 w-32 text-sm"
                  @change="handleSingleStatusChange(order)">
                  <option value="">— Select Status —</option>
                  <option value="7">Pending</option>  
                  <option value="9">Rescheduled</option>
                  <option value="10">Cancelled</option>
                  <option value="11">Dispatched</option>
                  <option value="12">Print Initiated</option>
                </select>
              </td>


              <td class="px-4 py-3 border-b text-md">
                {{ formatDate(order.fitment_date) }}

              </td>
              <td class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-right">
                <label class="flex items-center justify-center">
                  <input type="checkbox"
                    class="scale-200 accent-green-600 rounded border-4 border-green-400 shadow focus:ring-2 focus:ring-green-300 transition-all duration-150 cursor-pointer row-checkbox"
                    :checked="order.selected" @change="order.selected = $event.target.checked" />
                </label>
              </td>

            </tr>
            <tr v-if="orders.length === 0">
              <td colspan="12" class="text-center text-gray-400 py-8">No records found.</td>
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
import Toastify from 'toastify-js';
import ChangeMassModal from './ChangeMassModal.vue';
import "toastify-js/src/toastify.css";
import PrinterLayout from '@/layout/PrinterLayout.vue';
import vue from '@heroicons/vue';


export default {
  components: {
    PrinterLayout, Pagination, ExportButtons, ClockIcon, ClipboardDocumentIcon, CheckIcon, EyeIcon, ReusableModal, OrderProgress, ConfirmModal, ChangeMassModal
  },
  name: 'Dashboard',
  data() {
    return {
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
        status: '',
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 25,
        total: 0,
      },
    };
  },
  async created() {
    const { data, message, isLoading, authorized, fetchData } = useFetchData(`${this.$apiBase}/printer/dashboard`);

    await fetchData();
   
    this.user = data.value?.data?.user || {};
    this.dealers = data.value?.data?.dealers || {};
    this.message = data.value?.data?.message || message.value || '';
    this.isLoading = isLoading.value;
    this.authorized = authorized.value;
    console.log(this.dealers, 'dealers');
    if (this.authorized) {
      await this.fetchOrders();
    } else {
      this.$auth.logout();
    }
  },
  methods: {
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleString();
    },
    handleMassConfirmed() {
      Toastify({
        text: "Status changed successfully!",
        duration: 3000,
        gravity: "top",
        position: "right",
        backgroundColor: "#4CAF50",
        close: true
      }).showToast();

      setTimeout(() => {
        location.reload();
      }, 1200);

      this.showMassModal = false;

    },
    handleMassCancel() {
      this.showMassModal = false;
    },
    handleMassError(error) {
      Toastify({
        text: "Something went wrong!",
        duration: 3000,
        gravity: "top",
        position: "right",
        backgroundColor: "#F44336",
        close: true
      }).showToast();
     
      this.showMassModal = false;
    },

    changeMassStatus() {
      this.selectedOrders = this.orders
        .filter(order => order.selected)
        .map(order => order.hsrp_request_id);

      this.showMassModal = true;
    },
    statusChangedSuccess() {
      Toastify({
        text: "Status changed successfully!",
        duration: 3000,
        gravity: "top",
        position: "right",
        backgroundColor: "#4CAF50",
        close: true
      }).showToast();
      this.showConfirmModal = false;
      this.fetchOrders(1);
    },
    handleSingleStatusChange(order) {
      this.selectedHsrpId = order.hsrp_request_id;
      this.selectedStatus = order.order_status;
      this.showConfirmModal = true;


    },
    async searchOrders() {
      await this.fetchStatusOrders()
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
    async fetchOrders() {
      const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/orders`);
      await fetchData({ method: 'POST' });
      // Fix: handle API response structure
      if (data.value && Array.isArray(data.value.data)) {
        this.orders = data.value.data
          .filter(order => order.order_status != 8 && order.order_status != 11 && order.order_status > 6)
          .map(order => ({ ...order, selected: false }));
        
      } else {
        this.orders = [];
      }
    },



    async fetchStatusOrders() {
      // Check if all filter keys are empty
      const { from, to, status, dealers } = this.filters;
      if (!from && !to && !status && !dealers) {
        await this.fetchOrders();
      } else {
        try {
          const token = localStorage.getItem('token');
          const payload = {};
          if (from) payload.from = from;
          if (to) payload.to = to;
          if (status) payload.status = status;
          if (dealers) payload.dealers = dealers;

          const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/orders/`);
          await fetchData({
            method: 'POST',
            body: payload,
            headers: {
              Authorization: `Bearer ${token}`
            }
          });

          if (data.value && Array.isArray(data.value.data)) {
            this.orders = data.value.data
              .filter(order => order.order_status != 8 && order.order_status != 11 && order.order_status > 6)
              .map(order => ({ ...order, selected: false }));
          } else {
            this.orders = [];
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


};
</script>

<style>
.printer-order-container {
  width: 90%;
}
</style>