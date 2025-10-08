<template>
  <AdminLayout>
    <div class="w-lg mx-auto bg-white rounded-xl shadow p-6">
      <h2 class="text-2xl font-bold mb-6 text-gray-700">HSRP Orders</h2>
      <!-- Filters -->
      <div
        v-if="!showDetailsModal"
        class="flex flex-wrap items-center gap-4 mb-6 bg-gray-100 p-4 rounded-lg shadow-sm"
        style="box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1)"
      >
        <!-- Search Input -->
        <div class="flex flex-col">
          <label for="search" class="text-sm font-medium mb-1 text-gray-700">
            Search
          </label>
          <input
            id="search"
            v-model="filters.search"
            type="text"
            placeholder="Search by Reg. No, Chassis, Owner, Phone, Email"
            class="border border-gray-300 rounded-md px-4 py-2 w-42 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <!-- From Date -->
        <div class="flex flex-col">
          <label for="from-date" class="text-sm font-medium mb-1 text-gray-700">
            From Date
          </label>
          <input
            id="from-date"
            v-model="filters.from"
            type="date"
            class="border border-gray-300 rounded-md px-4 py-2 w-40"
          />
        </div>

        <!-- To Date -->
        <div class="flex flex-col">
          <label for="to-date" class="text-sm font-medium mb-1 text-gray-700">
            To Date
          </label>
          <input
            id="to-date"
            v-model="filters.to"
            type="date"
            class="border border-gray-300 rounded-md px-4 py-2 w-40"
          />
        </div>

        <!-- Vehicle Category -->
        <div class="flex flex-col">
          <label
            for="vehicle-category"
            class="text-sm font-medium mb-1 text-gray-700"
          >
            Vehicle Category
          </label>
          <select
            id="vehicle-category"
            v-model="filters.vehicleCategory"
            class="border border-gray-300 rounded-md px-4 py-2 w-44"
          >
            <option value="">All Vehicle Category</option>
            <option value="Car">Car</option>
            <option value="Bike">Bike</option>
            <option value="Truck">Truck</option>
            <option value="Bus">Bus</option>
          </select>
        </div>

        <!-- Order Status -->
        <div class="flex flex-col">
          <label
            for="order-status"
            class="text-sm font-medium mb-1 text-gray-700"
          >
            Order Status
          </label>
          <select
            id="order-status"
            v-model="filters.status"
            class="border border-gray-300 rounded-md px-4 py-2 w-44"
          >
            <option value="">All Statuses</option>
            <option value="Registration">Registration</option>
            <option value="OTP Verified">OTP Verified</option>
            <option value="Vehicle Registered">Vehicle Registered</option>
            <option value="Delivery Mode Selected">
              Delivery Mode Selected
            </option>
            <option value="Appointment Booked">Appointment Booked</option>
            <option value="Payment Completed">Payment Completed</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Rescheduled">Rescheduled</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Dispatched">Dispatched</option>
            <option value="Print Initiated">Print Initiated</option>
          </select>
        </div>

        <!-- Action Buttons -->
        <BaseButton @click="fetchOrders(1)" class="mt-5"> Search </BaseButton>

        <BaseButton @click="resetFilters" variant="gray" class="mt-5">
          Reset
        </BaseButton>

        <ExportButtons
          :data="exportData"
          :columns="exportColumns"
          fileName="hsrp_orders"
          class="mt-5"
        />
      </div>

      <!-- Table -->
      <div
        v-if="!showDetailsModal"
        class="overflow-x-auto mx-auto rounded-lg shadow-sm"
      >
        <table class="min-w-full table-auto border border-gray-300 text-sm">
          <thead class="bg-blue-50">
            <tr>
              <th class="px-4 py-2 border">#</th>
              <th class="px-4 py-2 border font-semibold text-sm">Owner Name</th>
              <th class="px-4 py-2 border font-semibold text-sm">Phone</th>
              <th class="px-4 py-2 border font-semibold text-sm">Email</th>
              <th class="px-4 py-2 border font-semibold text-sm">
                Vehicle Type
              </th>
              <th class="px-4 py-2 border font-semibold text-sm">
                Vehicle Category
              </th>
              <th class="px-4 py-2 border font-semibold text-sm">
                Registered Date
              </th>
              <th class="px-4 py-2 border font-semibold text-sm">Status</th>
              <th class="px-4 py-2 border font-semibold text-sm">Dealer</th>
              <th class="px-4 py-2 border font-semibold text-sm">Location</th>
              <th class="px-4 py-2 border font-semibold text-sm">Pincode</th>
              <th class="px-4 py-2 border font-semibold text-sm">Views</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(order, idx) in orders" :key="order.hsrp_request_id">
              <td class="px-4 py-2 border">
                {{
                  (pagination.current_page - 1) * pagination.per_page + idx + 1
                }}
              </td>
              <td class="px-4 py-2 border">{{ order.name || "-" }}</td>
              <td class="px-4 py-2 border">{{ order.phone || "-" }}</td>
              <td class="px-4 py-2 border">{{ order.email || "-" }}</td>
              <td class="px-4 py-2 border">{{ order.vehicle_type || "-" }}</td>
              <td class="px-4 py-2 border">
                {{ $capitalize(order.vehicle_category || "-") }}
              </td>
              <td class="px-4 py-2 border">
                {{ formatDate(order.request_created_at) }}
              </td>
              <td class="px-4 py-2 border">
                <span
                  :class="{
                    'text-green-600 font-semibold':
                      order.order_status === 'Registered',
                    'text-yellow-600 font-semibold':
                      order.order_status === 'Pending',
                    'text-red-600 font-semibold':
                      order.order_status === 'Rejected',
                    'text-gray-600 font-semibold': ![
                      'Registered',
                      'Pending',
                      'Rejected',
                      'Dispatched',
                      'Print Initiated',
                      'Completed',
                    ].includes(order.order_status),
                  }"
                  >{{ order.order_status || "-" }}</span
                >
              </td>
              <td class="px-4 py-2 border">
                <span v-if="order.dealer_name"
                  >{{ order.dealer_name }}({{ order.user_code }})</span
                >
                <span v-else>-</span>
              </td>

              <td class="px-4 py-2 border">
                {{ order.city || order.state || "-" }}
              </td>
              <td class="px-4 py-2 border">{{ order.pincode || "-" }}</td>
              <td class="px-4 py-2 border text-center">
                <button
                  class="text-green-600 hover:underline mr-2 px-2 py-2 rounded-full hover:bg-gray-100"
                  @click="openDetailsModal(order)"
                >
                  <EyeIcon class="w-5 h-5" />
                </button>
              </td>
            </tr>
            <tr v-if="orders.length === 0">
              <td colspan="12" class="text-center text-gray-500 py-6">
                No records found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Controls -->
      <Pagination
        v-if="!showDetailsModal"
        :currentPage="pagination.current_page"
        :lastPage="pagination.last_page"
        @change-page="goToPage"
      />

      <AdminOrderDetails
        v-if="showDetailsModal"
        :order="detailsTarget"
        :show="showDetailsModal"
        @close="closeDetailsModal"
      />
    </div>
  </AdminLayout>
</template>

<script>
import AdminLayout from "@/layout/AdminLayout.vue";
import { useFetchData } from "@/composables/useFetchData";
import Pagination from "@/components/Pagination.vue";
import ExportButtons from "@/components/admin/ExportButtons.vue";
import { EyeIcon } from "@heroicons/vue/24/outline";
import ReusableModal from "@/components/ReusableModal.vue";
import OrderProgress from "@/components/OrderProgress.vue";
import BaseButton from "@/components/BaseButton.vue";
import AdminOrderDetails from "@/backend/admin/AdminOrderDetails.vue";
import CustomTooltip from "@/components/CustomTooltip.vue";

// Map UI label to backend step number
const statusMap = {
  "User Details": 1,
  OTP: 2,
  "Vehicle Info": 3,
  "Delivery Mode": 4,
  Payment: 5,
  Appointment: 6,
  Pending: 7,
  Completed: 8,
  Rescheduled: 9,
  Cancelled: 10,
  Dispatched: 11,
  "Print Initiated": 12,
};

export default {
  name: "OrderList",
  components: {
    AdminLayout,
    Pagination,
    ExportButtons,
    ReusableModal,
    EyeIcon,
    OrderProgress,
    BaseButton,
    AdminOrderDetails,
    CustomTooltip,
  },
  data() {
    return {
      orders: [],
      filters: {
        search: "",
        from: "",
        to: "",
        vehicleCategory: "",
        status: "",
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 25,
        total: 0,
      },
      showDetailsModal: false,
      detailsTarget: {},
    };
  },
  created() {
    this.fetchOrders(1);
  },
  methods: {
    async fetchOrders(page = 1) {
      let params = [];
      if (this.filters.from) params.push(`date_from=${this.filters.from}`);
      if (this.filters.to) params.push(`date_to=${this.filters.to}`);
      if (this.filters.status) {
        const statusNumber = statusMap[this.filters.status];
        if (statusNumber !== undefined) {
          params.push(`status=${statusNumber}`);
        }
      }

      if (this.filters.search) params.push(`search=${this.filters.search}`);
      if (this.filters.vehicleCategory)
        params.push(`vehicleCategory=${this.filters.vehicleCategory}`);
      params.push(`page=${page}`);
      params.push(`per_page=${this.pagination.per_page}`);
      const query = params.length ? `?${params.join("&")}` : "";
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/orders${query}`
      );
      await fetchData({ method: "POST" });
      if (data.value && data.value.status && data.value.data) {
        this.orders = data.value.data.data;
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
    goToPage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.fetchOrders(page);
      }
    },
    resetFilters() {
      this.filters = {
        search: "",
        from: "",
        to: "",
        vehicleCategory: "",
        status: "",
      };
      this.fetchOrders(1);
    },
    formatDate(dateStr) {
      if (!dateStr) return "-";
      return new Date(dateStr).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    },
    openDetailsModal(order) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      this.detailsTarget = { ...order };
      this.showDetailsModal = true;
    },
    closeDetailsModal() {
      this.showDetailsModal = false;
      this.detailsTarget = {};
    },
  },
  computed: {
    exportColumns() {
      return [
        { label: "#", key: "index" },
        { label: "Reg. No.", key: "registration_number" },
        { label: "Owner", key: "name" },
        { label: "Phone", key: "phone" },
        { label: "Chassis", key: "chassis_number" },
        { label: "Vehicle Type", key: "vehicle_type" },
        { label: "HSRP Type", key: "hsrpType" },
        { label: "Registered", key: "request_created_at" },
        { label: "Status", key: "order_status" },
        { label: "Dealer", key: "dealer_id" },
        { label: "Location", key: "city" },
      ];
    },
    exportData() {
      return this.orders.map((o, i) => ({
        index:
          (this.pagination.current_page - 1) * this.pagination.per_page + i + 1,
        registration_number: o.registration_number,
        name: o.name,
        phone: o.phone,
        chassis_number: o.chassis_number,
        vehicle_type: o.vehicle_type,
        hsrpType: o.hsrpType,
        request_created_at: this.formatDate(o.request_created_at),
        order_status: o.order_status,
        dealer_id: o.dealer_id,
        city: o.city,
      }));
    },
  },
};
</script>
