<template>
  <DealerLayout>
    <template #default="{ statusMap }">
      <div
        class="w-lg mx-auto bg-white rounded-lg shadow-lg p-6 border border-gray-100"
      >
        <h2 class="text-2xl font-bold mb-6 text-gray-700">HSRP Orders</h2>

        <!-- Filters -->
        <!-- Filters -->
        <div
          class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm"
          style="box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1)"
          v-if="!showDetailsModal"
        >
          <div class="flex flex-col">
            <label class="text-sm font-medium mb-1 text-gray-700">Search</label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Enter Reg. No, Chassis, Owner, Phone, Email, Order ID"
              class="border border-gray-300 rounded-md px-4 py-2 w-96 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-medium mb-1 text-gray-700"
              >From Date</label
            >
            <input
              v-model="filters.from"
              type="date"
              class="border border-gray-300 rounded-md px-4 py-2 w-40"
            />
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-medium mb-1 text-gray-700"
              >To Date</label
            >
            <input
              v-model="filters.to"
              type="date"
              class="border border-gray-300 rounded-md px-4 py-2 w-40"
            />
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-medium mb-1 text-gray-700"
              >Vehicle Category</label
            >
            <select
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

          <div class="flex flex-col">
            <label class="text-sm font-medium mb-1 text-gray-700"
              >Order Status</label
            >
            <select
              v-model="filters.status"
              class="border border-gray-300 rounded-md px-4 py-2 w-44"
            >
              <option value="">All Statuses</option>
              <option value="1">{{ statusMap[1] }}</option>
              <option value="2">{{ statusMap[2] }}</option>
              <option value="3">{{ statusMap[3] }}</option>
              <option value="4">{{ statusMap[4] }}</option>
              <option value="5">{{ statusMap[5] }}</option>
              <option value="6">{{ statusMap[6] }}</option>
              <option value="7">{{ statusMap[7] }}</option>
              <option value="8">{{ statusMap[8] }}</option>
              <option value="9">{{ statusMap[9] }}</option>
              <option value="10">{{ statusMap[10] }}</option>
              <option value="11">{{ statusMap[11] }}</option>
              <option value="12">{{ statusMap[12] }}</option>
            </select>
          </div>

          <button
            class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
            @click="fetchOrders(1)"
          >
            Search
          </button>
          <button
            class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
            @click="resetFilters"
          >
            Reset
          </button>

          <ExportButtons
            :data="exportData"
            :columns="exportColumns"
            fileName="hsrp_orders"
          />
        </div>

        <!-- Table -->
        <div
          class="overflow-x-auto bg-gradient-to-br py-8 rounded-xl"
          v-if="!showDetailsModal"
        >
          <table
            class="min-w-full table-auto overflow-hidden rounded-xl shadow-lg"
          >
            <thead class="bg-blue-200">
              <tr>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-center w-12"
                >
                  <input
                    type="checkbox"
                    v-model="selectAll"
                    @change="toggleSelectAll"
                  />
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left"
                >
                  Order Id
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left"
                >
                  Owner Name
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left"
                >
                  Phone
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left"
                >
                  Vehicle Type
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left"
                >
                  Vehicle Category
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left"
                >
                  Registered Date
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left"
                >
                  Status
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left"
                >
                  Location
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left"
                >
                  Pincode
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-center"
                >
                  Views
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 shadow-green-600 text-sm text-left"
                >
                  Slot Time
                </th>
              </tr>
            </thead>
            <tbody class="bg-white">
              <tr
                v-for="(order, idx) in orders"
                :key="order.hsrp_request_id"
                :class="[
                  idx % 2 === 0 ? 'bg-white' : 'bg-gray-200', // zebra striping
                ]"
              >
                <td class="px-3 py-[0.4rem] border-b text-sm text-center">
                  <input
                    type="checkbox"
                    v-model="selectedOrders"
                    :value="order.id"
                    @change="updateSelectAll"
                    v-if="
                      order.order_status != '12' && order.order_status != '8'
                    "
                    class="cursor-pointer"
                  />
                </td>
                <td class="px-3 py-[0.4rem] border-b text-base">
                  {{ order.order_id || "N/A" }}
                </td>
                <td class="px-3 py-[0.4rem] border-b">
                  {{ $capitalize(order.name) || "-" }}
                </td>
                <td class="px-3 py-[0.4rem] border-b">
                  {{ order.phone || "-" }}
                </td>
                <td class="px-3 py-[0.4rem] border-b">
                  {{ order.vehicle_type || "-" }}
                </td>
                <td class="px-3 py-[0.4rem] border-b">
                  {{ $capitalize(order.vehicle_category || "-") }}
                </td>
                <td class="px-3 py-[0.4rem] border-b">
                  {{ formatDate(order.order_created_at) }}
                </td>
                <td class="px-3 py-[0.4rem] border-b">
                  <span
                    :class="getStatusClass(order.order_status)"
                    class="inline-flex items-center whitespace-nowrap px-2 py-1 rounded-full text-xs font-semibold"
                  >
                    {{ statusMap[String(order.order_status)] || "-" }}
                  </span>
                </td>

                <td class="px-3 py-[0.4rem] border-b">
                  {{ order.city || order.state || "-" }}
                </td>
                <td class="px-3 py-[0.4rem] border-b">
                  {{ order.pincode || "-" }}
                </td>
                <td class="px-3 py-[0.4rem] border-b text-center">
                  <button
                    @click="openDetailsModal(order)"
                    class="text-blue-600 hover:text-blue-800"
                  >
                    <EyeIcon class="w-5 h-5 mx-auto" />
                  </button>
                </td>
                <td class="text-[0.7rem] px-3 py-[0.4rem] border-b text-center">
                  <CustomTooltip variant="outline" position="left">
                    {{ order.slot_time || "-" }} |
                    {{ order.fitment_date || "-" }}
                    <template #tooltip>
                      {{ order.slot_time || "-" }} |
                      {{ order.fitment_date || "-" }}
                    </template>
                  </CustomTooltip>
                </td>
              </tr>

              <tr v-if="orders.length === 0">
                <td colspan="12" class="text-center text-gray-400 py-8">
                  No records found.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Reschedule Button -->
        <div v-if="selectedOrders.length > 0" class="mt-4">
          <button
            @click="navigateToReschedule"
            class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Reschedule Selected
          </button>
        </div>

        <!-- Pagination Controls -->
        <Pagination
          v-if="!showDetailsModal"
          :currentPage="pagination.current_page"
          :lastPage="pagination.last_page"
          @change-page="goToPage"
        />

        <DealerOrderDetails
          :order="detailsTarget"
          v-if="showDetailsModal"
          @close="closeDetailsModal"
        />

        <!-- Details Modal -->

        <ReusableModal
          :show="showRescheduleModal"
          @close="closeRescheduleModal"
          class=""
        >
          <div class="p-2">
            <span class="text-indigo-900 font-bold"
              >Order ID:
              {{ rescheduleForm.order?.fitment_order_id || "-" }}</span
            >
            <label class="block mb-2">Select New Date & Time:</label>
            <flatPickr
              v-model="rescheduleForm.datetime"
              :config="flatpickrConfig"
              class="border rounded px-3 py-2 mb-4 w-full"
              placeholder="Pick date and time"
            />

            <label class="block mb-2">Remark</label>
            <select
              v-model="rescheduleForm.remarkType"
              class="border rounded px-3 py-2 mb-4 w-full"
            >
              <option value="" disabled>Select reason</option>
              <option value="Customer Not Available">
                Customer Not Available
              </option>
              <option value="Vehicle Not Present">Vehicle Not Present</option>
              <option value="Fitment Center Closed">
                Fitment Center Closed
              </option>
              <option value="Technical Issue">Technical Issue</option>
              <option value="Other">Other</option>
            </select>

            <div v-if="rescheduleForm.remarkType === 'Other'">
              <input
                v-model="rescheduleForm.customRemark"
                type="text"
                class="border rounded px-3 py-2 mb-4 w-full"
                placeholder="Enter custom remark"
              />
            </div>

            <button
              class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              @click="submitReschedule"
              :disabled="
                !rescheduleForm.datetime ||
                !rescheduleForm.remarkType ||
                (rescheduleForm.remarkType === 'Other' &&
                  !rescheduleForm.customRemark)
              "
            >
              Save
            </button>
          </div>
        </ReusableModal>
      </div>
    </template>
  </DealerLayout>
</template>

<script>
import { useFetchData } from "@/composables/useFetchData";
import Pagination from "@/components/Pagination.vue";
import ExportButtons from "@/components/admin/ExportButtons.vue";
import {
  EyeIcon,
  ClipboardDocumentIcon,
  ClockIcon,
  CheckCircleIcon,
  CheckIcon,
} from "@heroicons/vue/24/outline";
import ReusableModal from "@/components/ReusableModal.vue";
import OrderProgress from "@/components/OrderProgress.vue";
import DealerLayout from "@/layout/DealerLayout.vue";
import flatPickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";
import DealerOrderDetails from "./DealerOrderDetails.vue";
import CustomTooltip from "@/components/CustomTooltip.vue";

export default {
  name: "OrderList",
  components: {
    DealerLayout,
    flatPickr,
    Pagination,
    ExportButtons,
    ClockIcon,
    ClipboardDocumentIcon,
    CheckIcon,
    EyeIcon,
    ReusableModal,
    OrderProgress,
    DealerOrderDetails,
    CustomTooltip,
  },
  data() {
    return {
      selectAll: false,
      selectedOrders: [],

      showRescheduleModal: false,
      rescheduleForm: {
        datetime: "",
        remarkType: "",
        customRemark: "",
      },
      selectedOrder: null,
      flatpickrConfig: {
        enableTime: true,
        dateFormat: "Y-m-d H:i",
        minDate: "today",
      },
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
        per_page: 10,
        total: 0,
      },
      showDetailsModal: false,
      detailsTarget: {},
      rescheduleForm: {
        order: null,
        date: "",
        time: "",
        datetime: "",
        remarkType: "",
        customRemark: "",
      },
    };
  },
  created() {
    this.fetchOrders(1);
  },
  methods: {
    toggleSelectAll() {
      if (this.selectAll) {
        this.selectedOrders = this.orders
          .filter(
            (order) => order.order_status !== "12" && order.order_status !== "8"
          )
          .map((order) => order.id);
      } else {
        this.selectedOrders = [];
      }
    },
    updateSelectAll() {
      const eligibleIds = this.orders
        .filter(
          (order) => order.order_status !== "12" && order.order_status !== "8"
        )
        .map((order) => order.id);

      this.selectAll = eligibleIds.every((id) =>
        this.selectedOrders.includes(id)
      );
    },
    navigateToReschedule() {
      const selectedOrdersData = this.orders.filter(
        (order) =>
          this.selectedOrders.includes(order.id) &&
          order.order_status != "12" &&
          order.order_status != "8"
      );

      sessionStorage.setItem(
        "selectedOrdersForReschedule",
        JSON.stringify(selectedOrdersData)
      );

      this.$router.push({
        name: "OrderReschedule",
      });
    },
    getStatusClass(status) {
      const statusStr = String(status);
      switch (statusStr) {
        case "7": // Pending
          return "bg-yellow-100 text-yellow-700";
        case "10": // Cancelled
          return "bg-red-100 text-red-700";
        case "8": // Completed
          return "bg-green-100 text-green-700";
        default:
          return "bg-gray-100 text-gray-700";
      }
    },
    async fetchOrders(page = 1) {
      let params = [];
      if (this.filters.from) params.push(`date_from=${this.filters.from}`);
      if (this.filters.to) params.push(`date_to=${this.filters.to}`);
      if (this.filters.status) {
        params.push(`status=${this.filters.status}`);
      }

      if (this.filters.search) params.push(`search=${this.filters.search}`);
      if (this.filters.vehicleCategory)
        params.push(`vehicleCategory=${this.filters.vehicleCategory}`);
      params.push(`page=${page}`);
      params.push(`per_page=${this.pagination.per_page}`);
      const query = params.length ? `?${params.join("&")}` : "";

      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/dealer/orders${query}`
      );
      await fetchData({ method: "POST" });

      try {
        if (
          data.value &&
          data.value.status &&
          Array.isArray(data.value.data.data)
        ) {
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
      } catch (e) {
        console.error("Error parsing orders response:", e);
        this.orders = [];
        this.pagination = {
          current_page: 1,
          last_page: 1,
          per_page: 10,
          total: 0,
        };
      }
    },
    onFileChange(field, event) {
      const file = event.target.files[0];
      if (file) {
        this.form[field] = file;
      }
    },
    async handleSubmit() {
      const formData = new FormData();
      for (const key in this.form) {
        formData.append(key, this.form[key]);
      }
      if (this.filters.search) params.push(`search=${this.filters.search}`);
      if (this.filters.vehicleCategory)
        params.push(`vehicleCategory=${this.filters.vehicleCategory}`);
      params.push(`page=${page}`);
      params.push(`per_page=${this.pagination.per_page}`);
      const query = params.length ? `?${params.join("&")}` : "";
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/dealer/orders${query}`
      );
      await fetchData({ method: "POST" });

      try {
        if (data.value && data.value.status) {
          this.orders = data.value.data.data || [];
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
      } catch (e) {
        console.error("Error parsing orders response:", e);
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
      this.selectedOrders = [];
      if (page >= 1 && page <= this.pagination.last_page) {
        this.fetchOrders(page);
      }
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
    async changeOrderStatus(order, status) {
      const statusLabel = status === 8 ? "Completed" : "Rescheduled";
      if (
        !confirm(
          `Are you sure you want to mark this order as "${statusLabel}"?`
        )
      )
        return;

      const { fetchData } = useFetchData(
        `${this.$apiBase}/dealer/orders/${order.hsrp_request_id}/status`
      );

      try {
        await fetchData({
          method: "POST", // Fixed typo: was 'PAre OST'
          body: { status },
        });

        this.$toast.success(`Order marked as ${statusLabel}`);
        this.fetchOrders(this.pagination.current_page);
      } catch (error) {
        this.$toast.error(error?.message || "Failed to update status");
      }
    },
    openRescheduleModal(order) {
      this.rescheduleForm.order = order;
      this.rescheduleForm.date = "";
      this.rescheduleForm.time = "";
      this.rescheduleForm.datetime = "";
      this.rescheduleForm.remarkType = "";
      this.rescheduleForm.customRemark = "";
      this.showRescheduleModal = true;
    },
    closeRescheduleModal() {
      this.showRescheduleModal = false;
    },

    async submitReschedule() {
      if (!this.rescheduleForm.datetime) return;
      const [fitment_date, slot_time] = this.rescheduleForm.datetime.split(" ");

      const remarks =
        this.rescheduleForm.remarkType === "Other"
          ? this.rescheduleForm.customRemark
          : this.rescheduleForm.remarkType;

      const { fetchData } = useFetchData(
        `${this.$apiBase}/dealer/orders/${this.rescheduleForm.order.hsrp_request_id}/status`
      );
      await fetchData({
        method: "POST",
        body: {
          status: 9,
          fitment_date,
          slot_time,
          remarks,
        },
      });
      this.$toast.success("Order rescheduled!");
      this.showRescheduleModal = false;
      this.fetchOrders(this.pagination.current_page);
    },
    resetFilters() {
      this.filters = {
        search: "",
        from: "",
        to: "",
        vehicleCategory: "", // Fixed typo: was vehicleType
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
        { label: "Vehicle Category", key: "vehicle_category" },
        { label: "Registered", key: "request_created_at" },
        { label: "Status", key: "order_status" },
        { label: "Location", key: "city" },
      ];
    },
    exportData() {
      if (!Array.isArray(this.orders) || this.orders.length === 0) {
        return [];
      }

      return this.orders.map((o, i) => ({
        index:
          (this.pagination.current_page - 1) * this.pagination.per_page + i + 1,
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

<style>
input::placeholder {
  font-size: 0.9rem;
}
</style>
