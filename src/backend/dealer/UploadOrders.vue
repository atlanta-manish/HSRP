<template>
  <DealerLayout>
    <GlobalLoader v-if="isLoading" message="Uploading orders..." />
    <div
      class="w-lg mx-auto bg-white rounded-lg shadow-lg p-6 border border-gray-100"
    >
      <!-- Balance Confirmation Modal -->
      <transition name="fade">
        <div
          v-if="showBalanceModal"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        >
          <div
            class="relative bg-white rounded-lg shadow-2xl px-8 py-7 w-full max-w-sm mx-auto border border-gray-100"
          >
            <button
              @click="showBalanceModal = false"
              class="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors text-2xl font-bold focus:outline-none"
              aria-label="Close"
            >
              ×
            </button>
            <div class="flex flex-col items-center gap-2">
              <div
                class="w-14 h-14 rounded-lg bg-blue-100 flex items-center justify-center mb-2"
              >
                <ArrowUpTrayIcon class="w-8 h-8 text-blue-600" />
              </div>
              <h3
                class="text-2xl font-extrabold text-blue-800 mb-2 tracking-tight"
              >
                Order Payment Summary
              </h3>
            </div>
            <div class="divide-y divide-gray-100 mb-7 mt-4">
              <div class="flex justify-between py-3">
                <span class="text-gray-600 font-medium">Current Balance</span>
                <span class="text-green-600 font-bold tabular-nums"
                  >₹{{ balance }}</span
                >
              </div>
              <div class="flex justify-between py-3">
                <div>
                  <span class="text-gray-600 font-medium">Order Price</span>
                  <small class="block text-xs text-red-500">
                    {{ balance - orderPrice < 0 ? "Overdraft Amount" : "" }}
                  </small>
                </div>
                <span class="text-rose-600 font-bold tabular-nums"
                  >₹{{ orderPrice }}</span
                >
              </div>

              <div class="flex justify-between py-3">
                <span class="text-gray-900 font-semibold">After Balance</span>
                <span
                  :class="afterBalance < 0 ? 'text-rose-600' : 'text-blue-700'"
                  class="font-bold tabular-nums"
                >
                  ₹{{ (Number(balance) - Number(orderPrice)).toFixed(2) }}
                </span>
              </div>
            </div>
            <div
              v-if="balance - orderPrice < 0"
              class="mt-4 text-center text-red-500 font-bold mb-3"
            >
              ⚠️Using Overdraft balance
            </div>
            <div class="flex justify-center">
              <button
                @click="
                  showBalanceModal = false;
                  handleSubmitOrders();
                "
                class="px-8 py-2.5 rounded-md font-bold shadow-lg transition bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-base disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                Confirm & Proceed
              </button>
            </div>
          </div>
        </div>
      </transition>

      <h2 class="text-2xl font-bold mb-6 text-gray-700">Bulk Order Upload</h2>

      <!-- Filters -->
      <div
        class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm"
        style="box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1)"
      >
        <ExportButtons
          :data="exportData"
          :columns="exportColumns"
          fileName="hsrp_orders"
        />

        <label
          class="px-5 py-2 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700 cursor-pointer flex items-center gap-2 transition-all duration-200 shadow hover:shadow-md"
        >
          <ArrowUpTrayIcon class="h-5 w-5" />
          <span>Import CSV/Excel File</span>
          <input
            type="file"
            @change="handleExcelUpload"
            accept=".csv,.xlsx"
            class="hidden"
          />
        </label>
      </div>

      <!-- Table -->
      <div class="shadow-lg rounded-lg">
        <div v-if="!showCalendar" class="overflow-x-auto">
          <table
            class="w-full table-auto border border-gray-200 overflow-hidden rounded-xl"
          >
            <thead class="bg-blue-200">
              <tr>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-left"
                >
                  Chassis Number
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-left"
                >
                  Vehicle Number
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-left"
                >
                  Vehicle Category
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-left"
                >
                  Registered Date
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-left"
                >
                  Status
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-left"
                >
                  Location
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-left"
                >
                  Pincode
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-left"
                >
                  Upload Doc
                </th>
                <th
                  class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-center"
                >
                  <label class="flex flex-col items-center gap-1">
                    <span>All</span>
                    <input
                      type="checkbox"
                      class="scale-150 accent-blue-600 rounded border-4 border-blue-400 shadow focus:ring-2 focus:ring-blue-300 transition-all duration-150 cursor-pointer"
                      @change="toggleSelectAll($event.target.checked)"
                    />
                  </label>
                </th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="(order, idx) in orders"
                :key="order.hsrp_request_id"
                :class="[
                  idx % 2 === 0 ? 'bg-white' : 'bg-gray-200', // zebra striping
                ]"
              >
                <td class="px-3 py-2 border-b">
                  {{ order.chassis_number || "-" }}
                </td>
                <td class="px-3 py-2 border-b">
                  {{ order.vehicle_number || "-" }}
                </td>
                <td class="px-3 py-2 border-b">
                  {{ $capitalize(order.vehicle_category || "-") }}
                </td>
                <td class="px-3 py-2 border-b">
                  {{ $formatDate(order.order_created_at) }}
                </td>
                <td class="px-3 py-2 border-b">
                  <span>{{ order.order_status || "-" }}</span>
                </td>
                <td class="px-3 py-2 border-b">
                  {{ order.city || order.state || "-" }}
                </td>
                <td class="px-3 py-2 border-b">{{ order.pincode || "-" }}</td>
                <td class="px-3 py-2 border-b text-center">
                  <label
                    class="relative cursor-pointer flex flex-col items-center"
                  >
                    <span class="text-xs text-blue-600 mb-1"
                      >Upload Document</span
                    >
                    <input
                      type="file"
                      @change="(e) => handleDocUpload(e, order)"
                      class="hidden"
                      accept="application/pdf,image/*"
                    />
                    <div
                      class="bg-blue-50 hover:bg-blue-100 border border-blue-300 rounded-lg p-1 transition-all"
                    >
                      <ArrowUpTrayIcon class="h-5 w-5 text-blue-600" />
                    </div>
                    <span class="text-xs mt-1 text-gray-500">{{
                      order.uploadedFile?.name || ""
                    }}</span>
                  </label>
                </td>
                <td class="px-3 py-2 border-b text-center">
                  <input
                    type="checkbox"
                    v-model="order.selected"
                    class="scale-150 accent-blue-600 rounded border-2 border-blue-400 shadow focus:ring-2 focus:ring-blue-300 transition-all duration-150 cursor-pointer"
                  />
                </td>
              </tr>
              <tr v-if="orders.length === 0">
                <td colspan="12" class="text-center text-gray-400 py-8">
                  No records were found.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="flex justify-end mt-4">
        <button
          id="confirmOrdersBtn"
          class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 cursor-pointer hidden"
          @click="handleConfirmOrders"
        >
          Confirm Selected Orders
        </button>
      </div>
    </div>
  </DealerLayout>
</template>

<script>
import { useFetchData } from "@/composables/useFetchData";
import GlobalLoader from "@/components/GlobalLoader.vue";
import ExportButtons from "@/components/admin/ExportButtons.vue";
import { ArrowUpTrayIcon } from "@heroicons/vue/24/outline";
import ReusableModal from "@/components/ReusableModal.vue";
import OrderProgress from "@/components/OrderProgress.vue";
import DealerLayout from "@/layout/DealerLayout.vue";
import flatPickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";
import * as XLSX from "xlsx";

export default {
  name: "OrderList",
  components: {
    DealerLayout,
    ReusableModal,
    OrderProgress,
    flatPickr,
    GlobalLoader,
    ExportButtons,
    ArrowUpTrayIcon,
  },

  data() {
    return {
      showBalanceModal: false,
      balance: 2500,
      orderPrice: 1200,
      showCalendar: false,
      calenderData: {},
      showRescheduleModal: false,
      rescheduleForm: {
        datetime: "",
        remarkType: "",
        customRemark: "",
      },
      flatpickrConfig: {
        enableTime: true,
        dateFormat: "Y-m-d H:i",
        minDate: "today",
      },
      orders: [],
      showDetailsModal: false,
      detailsTarget: {},
      isLoading: false,
    };
  },
  created() {
    this.fetchOrders(1);
  },
  methods: {
    handleDocUpload(event, order) {
      const file = event.target.files[0];

      if (file) {
        order.uploadedFile = file;
        document.getElementById("confirmOrdersBtn").classList.remove("hidden");
      } else {
        console.warn("No file selected");
      }
    },
    async handleConfirmOrders() {
      this.isLoading = true;

      const selectedOrders = this.orders
        .filter((order) => order.selected)
        .map((order) => ({
          hsrp_request_id: order.hsrp_request_id,
          uploadedFile: order.uploadedFile,
        }));

      if (!selectedOrders.length) {
        this.isLoading = false;
        this.$toast.error("Please select at least one order");
        return;
      }
      if (selectedOrders.some((order) => !order.uploadedFile)) {
        this.isLoading = false;
        this.$toast.error(
          "Please upload all required files for the selected orders"
        );
        return;
      }

      const formData = new FormData();

      selectedOrders.forEach((order, index) => {
        formData.append(
          `orders[${index}][hsrp_request_id]`,
          order.hsrp_request_id
        );
      });

      const { data, fetchData, message } = useFetchData(
        `${this.$apiBase}/get-temporary-orders-price`
      );

      await fetchData({
        method: "POST",
        body: formData,
      });

      this.isLoading = false;
      //console.log('recieved data ->',message.value)
      if (message.value == "Insufficient") {
        this.$toast.error("Please recharge your wallet before proceeding");
        return;
      }
      if (message.value == "Charge not found") {
        this.$toast.error(
          "No Pricing found for the selected order , Please contact Support"
        );
        return;
      }

      this.orderPrice = data.value.data.total_charge;
      this.balance = data.value.data.balance;
      this.showBalanceModal = true;
    },
    async handleSubmitOrders() {
      this.isLoading = true;

      const selectedOrders = this.orders
        .filter((order) => order.selected)
        .map((order) => ({
          hsrp_request_id: order.hsrp_request_id,
          uploadedFile: order.uploadedFile,
        }));

      if (!selectedOrders.length) {
        this.isLoading = false;
        this.$toast.error("Please select at least one order");
        return;
      }
      if (selectedOrders.some((order) => !order.uploadedFile)) {
        this.isLoading = false;
        this.$toast.error(
          "Please upload all required files for the selected orders"
        );
        return;
      }

      const formData = new FormData();

      selectedOrders.forEach((order, index) => {
        formData.append(
          `orders[${index}][hsrp_request_id]`,
          order.hsrp_request_id
        );
        formData.append(`orders[${index}][uploadedFile]`, order.uploadedFile);
      });

      formData.append(`order_price`, this.orderPrice);
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/dealer/confirm-orders`
      );
      await fetchData({
        body: formData,
      });
      this.isLoading = false;
      if (data.value.status) {
        this.$toast.success("Orders confirmed successfully!");
      } else {
        this.$toast.error(data.value.message);
      }
      this.fetchOrders(1);
    },
    toggleSelectAll(checked) {
      this.orders.forEach((order) => {
        order.selected = checked;
      });
    },

    async fetchOrders(page = 1) {
      const query = "";
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/dealer/temporary-orders`
      );
      await fetchData({ method: "POST" });
      if (data.value && data.value.status && Array.isArray(data.value.data)) {
        this.orders = data.value.data.map((order) => ({
          ...order,
          selected: false,
        }));
      } else {
        this.orders = [];
      }
    },
    async handleExcelUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      this.isLoading = true;
      const reader = new FileReader();
      try {
        const fileData = await new Promise((resolve, reject) => {
          reader.onload = (e) => resolve(e.target.result);
          reader.onerror = reject;

          if (file.name.endsWith(".csv")) {
            reader.readAsText(file);
          } else {
            reader.readAsArrayBuffer(file);
          }
        });

        let workbook;

        if (file.name.endsWith(".csv")) {
          workbook = XLSX.read(fileData, { type: "string" });
        } else {
          const data = new Uint8Array(fileData);
          workbook = XLSX.read(data, { type: "array" });
        }

        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet, { defval: "" });
        jsonData.forEach((row) => {
          if (typeof row["MFG DATE"] === "number") {
            row["MFG DATE"] = this.excelDateToJSDate(row["MFG DATE"]);
          }
          if (typeof row["DATE OF REG (DD-MON-YYYY)"] === "number") {
            row["DATE OF REG (DD-MON-YYYY)"] = this.excelDateToJSDate(
              row["DATE OF REG (DD-MON-YYYY)"]
            );
          }
        });

        if (jsonData.length == 0) {
          this.$toast.error("No data found in the file!");
          event.target.value = "";
          return;
        }

        await this.bulkUploadOrders(jsonData);
        event.target.value = "";
      } catch (error) {
        console.error("Error reading file:", error);
        this.$toast.error("Error reading CSV file");
      } finally {
        this.isLoading = false;
      }
    },
    excelDateToJSDate(serial) {
      const utc_days = Math.floor(serial - 25569);
      const utc_value = utc_days * 86400;
      const date_info = new Date(utc_value * 1000);

      const fractional_day = serial - Math.floor(serial) + 0.0000001;
      let total_seconds = Math.floor(86400 * fractional_day);

      const seconds = total_seconds % 60;
      total_seconds -= seconds;

      const hours = Math.floor(total_seconds / (60 * 60));
      const minutes = Math.floor(total_seconds / 60) % 60;

      date_info.setHours(hours);
      date_info.setMinutes(minutes);
      date_info.setSeconds(seconds);

      return date_info.toISOString().split("T")[0];
    },

    async bulkUploadOrders(orders) {
      this.isLoading = true;
      try {
        // Example: send to your backend API
        const { data, fetchData } = useFetchData(
          `${this.$apiBase}/dealer/orders/bulk-upload`
        );
        await fetchData({
          method: "POST",
          body: { orders },
        });

        if (data.value.status) {
          this.$toast.success("Bulk upload successful!");
          this.fetchOrders(1); // Refresh list
        } else {
          this.$toast.error(data.value.message || "Bulk upload failed!");
        }
      } catch (error) {
        this.$toast.error("Error uploading orders!");
      } finally {
        this.isLoading = false;
      }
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
      return this.orders.map((o, i) => ({
        index: i + 1,
        registration_number: o.registration_number,
        name: o.name,
        phone: o.phone,
        chassis_number: o.chassis_number,
        vehicle_type: o.vehicle_type,
        vehicle_category: o.vehicle_category,
        request_created_at: o.request_created_at,
        order_status: o.order_status,
        dealer_id: o.dealer_id,
        city: o.city,
      }));
    },
  },
};
</script>
