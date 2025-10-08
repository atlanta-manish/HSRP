<template>
  <DealerLayout
    @update:totalOrders="(count) => (summary.orders = count || 0)"
    @update:pendingRequestCount="(count) => (summary.pending = count || 0)"
    @update:ordersDone="(count) => (summary.ordersDone = count || 0)"
    v-slot="{ username, statusMap }"
  >
    <DealerTotalOrder
      v-if="activeComponent === 'total'"
      @back="activeComponent = ''"
    />
    <DealerPending
      v-if="activeComponent === 'pending'"
      @back="activeComponent = ''"
    />
    <DealerDone
      v-if="activeComponent === 'done'"
      @back="activeComponent = ''"
    />

    <div v-if="!activeComponent" class="max-w-7xl mx-auto p-6">
      <!-- Dashboard Title -->
      <div class="mb-5 flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-700">
            Welcome <span class="text-blue-500">{{ username }}</span>
          </h1>
          <p class="text-gray-700 mt-1">Overview of HSRP operations.</p>
        </div>
      </div>

      <!-- Summary Cards -->
      <div
        class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 bg-gray-50 rounded-xl p-4"
        style="box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1)"
      >
        <!-- Total Orders -->
        <div
          class="bg-white border border-blue-100 p-4 rounded-xl shadow-sm flex flex-col items-center transition hover:shadow-md hover:-translate-y-1 cursor-pointer group"
        >
          <div
            class="flex items-center justify-center w-9 h-9 rounded-full bg-blue-50 mb-2"
          >
            <svg
              class="w-5 h-5 text-blue-500"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M3 7h18M3 12h18M3 17h18"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="text-2xl font-extrabold text-blue-700">
            {{ summary.orders }}
          </div>
          <div class="text-gray-500 mt-0.5 font-medium text-sm">
            Total Orders
          </div>
        </div>

        <!-- Pending Actions -->
        <div
          class="bg-white border border-yellow-100 p-4 rounded-xl shadow-sm flex flex-col items-center transition hover:shadow-md hover:-translate-y-1 cursor-pointer group"
        >
          <div
            class="flex items-center justify-center w-9 h-9 rounded-full bg-yellow-50 mb-2"
          >
            <svg
              class="w-5 h-5 text-yellow-500"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="2"
              />
              <path
                d="M12 8v4l2 2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="text-2xl font-extrabold text-yellow-600">
            {{ summary.pending || 0 }}
          </div>
          <div class="text-gray-500 mt-0.5 font-medium text-sm">
            Pending Actions
          </div>
        </div>

        <!-- Orders Done -->
        <div
          class="bg-white border border-green-100 p-4 rounded-xl shadow-sm flex flex-col items-center transition hover:shadow-md hover:-translate-y-1 cursor-pointer group"
        >
          <div
            class="flex items-center justify-center w-9 h-9 rounded-full bg-green-50 mb-2"
          >
            <svg
              class="w-5 h-5 text-green-500"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 13l4 4L19 7"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="text-2xl font-extrabold text-green-600">
            {{ summary.ordersDone || 0 }}
          </div>
          <div class="text-gray-500 mt-0.5 font-medium text-sm">
            Orders Completed
          </div>
        </div>

        <!-- Cancelled Orders -->
        <div
          class="bg-white border border-red-100 p-4 rounded-xl shadow-sm flex flex-col items-center transition hover:shadow-md hover:-translate-y-1 cursor-pointer group"
        >
          <div
            class="flex items-center justify-center w-9 h-9 rounded-full bg-red-50 mb-2"
          >
            <svg
              class="w-5 h-5 text-red-500"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M6 18L18 6M6 6l12 12"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="text-2xl font-extrabold text-red-600">
            {{ summary.cancelled || 0 }}
          </div>
          <div class="text-gray-500 mt-0.5 font-medium text-sm">
            Cancelled Orders
          </div>
        </div>
      </div>

      <Card class="shadow-lg">
        <!-- Filters -->
        <h2 class="text-xl font-semibold text-gray-700 mb-5">Pending Orders</h2>
        <div
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 bg-gray-50 p-4 rounded-lg"
          style="box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1)"
        >
          <!-- Search Input -->
          <div class="flex flex-col">
            <label for="search" class="text-sm font-medium text-gray-700 mb-1">
              Search
            </label>
            <input
              id="search"
              v-model="filters.search"
              type="text"
              placeholder="Enter Reg. No, Chassis, Owner, Phone, Email, Order ID"
              class="border border-gray-300 rounded-md px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition placeholder:text-xs"
            />
          </div>

          <!-- Date Range Dropdown -->
          <div class="flex flex-col">
            <label
              for="dateRange"
              class="text-sm font-medium text-gray-700 mb-1"
            >
              Date Range
            </label>
            <select
              id="dateRange"
              v-model="dateRange"
              @change="handleDateRangeChange"
              class="border border-gray-300 rounded-md px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Date Range</option>
              <option value="today">Show Today Orders</option>
              <option value="tomorrow">Show Tomorrow Orders</option>
              <option value="next7">Show Next 7 Days Orders</option>
              <option value="all">Show All Orders</option>
            </select>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col justify-end">
            <div class="flex gap-2 flex-wrap">
              <button
                class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                @click="fetchOrders(1)"
              >
                Search
              </button>
              <button
                class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
                @click="clearFiltersAndFetch"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <!-- Recent Orders Table -->
        <div class="flex justify-end items-center mb-4">
          <router-link
            to="/dealer/orders"
            class="text-sm font-semibold text-blue-600 hover:underline"
          >
            View All Orders
          </router-link>
        </div>

        <div
          v-if="recentOrders.length"
          class="w-full overflow-x-auto rounded-lg shadow-md bg-white"
        >
          <table class="min-w-full text-sm text-left">
            <thead>
              <tr class="bg-blue-100 text-gray-700 text-sm">
                <th class="py-3 px-4 border">User</th>
                <th class="py-3 px-4 border">Vehicle</th>
                <th class="py-3 px-4 border">Order ID</th>
                <th class="py-3 px-4 border">Amount / Date</th>
                <th class="py-3 px-4 border">Status</th>
                <th class="py-3 px-4 border">Fitment</th>
                <th class="py-3 px-4 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="order in recentOrders"
                :key="order.id"
                class="hover:bg-blue-50 transition"
              >
                <!-- User -->
                <td class="py-4 px-4 border font-medium text-gray-900">
                  {{ order.user_name }}
                </td>

                <!-- Vehicle -->
                <td class="py-4 px-4 border text-gray-600">
                  <div class="flex flex-col">
                    <span class="text-gray-800">
                      {{ order.vehicle_type || "-" }} •
                      {{ $capitalize(order.vehicle_model) || "-" }}
                    </span>
                    <span class="text-xs text-gray-500 mt-1">
                      <strong>Vehicle No:</strong>
                      {{ order.vehicle_number || "-" }}
                    </span>
                  </div>
                </td>

                <!-- Order ID -->
                <td class="py-4 px-4 border text-gray-700">
                  {{ order.order_id || "-" }}
                </td>

                <!-- Amount / Date -->
                <td class="py-4 px-4 border text-gray-800">
                  <div>{{ order.total ? `Rs. ${order.total}` : "Self" }}</div>
                  <div class="text-xs text-gray-500 mt-1">
                    Ordered:
                    {{
                      new Date(order.order_created_at).toLocaleString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "numeric",
                        hour12: true,
                      })
                    }}
                  </div>
                </td>

                <!-- Status -->
                <td class="py-4 px-4 border">
                  <span
                    class="inline-block px-2 py-1 text-xs font-semibold rounded-full"
                    :class="
                      statusClassMap[+order.order_status] ||
                      'bg-gray-200 text-gray-700'
                    "
                  >
                    {{ statusMap[+order.order_status] || "Unknown" }}
                  </span>
                </td>

                <!-- Fitment -->
                <td class="py-4 px-4 text-xs border text-gray-700">
                  <template v-if="order.fitment_date">
                    {{
                      new Date(order.fitment_date).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                    }}
                    <span v-if="order.slot_time" class="ml-1 text-gray-500">
                      ({{ order.slot_time }})
                    </span>
                  </template>
                  <template v-else>
                    <span class="font-semibold text-gray-800"
                      >Self-installation</span
                    >
                  </template>
                </td>

                <!-- Actions -->
                <td class="py-4 px-4 border">
                  <div class="flex flex-wrap gap-2">
                    <!-- Receive -->
                    <button
                      v-if="order.order_status == 11"
                      @click="
                        order.order_status = 7;
                        selectedOrderId = order.order_id;
                        selectedStatus = 7;
                        showConfirmModal = true;
                      "
                      class="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs font-medium transition"
                    >
                      Receive
                    </button>

                    <!-- Upload Proof -->
                    <button
                      v-if="order.order_status == 7"
                      @click="openImageModal(order.order_id)"
                      class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition"
                    >
                      Upload Proof
                    </button>

                    <!-- Cancel -->
                    <button
                      v-if="order.order_status == 7"
                      @click="
                        order.order_status = 10;
                        selectedOrderId = order.order_id;
                        selectedStatus = 10;
                        showConfirmModal = true;
                      "
                      class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-medium transition"
                    >
                      Cancel
                    </button>

                    <!-- No Action -->
                    <div
                      v-if="order.order_status != 7 && order.order_status != 11"
                      class="text-xs text-gray-500 py-1"
                    >
                      No current action
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- No Orders Message -->
        <div
          v-else
          class="text-center text-gray-500 py-8 font-semibold text-base"
        >
          No pending orders.
        </div>

        <!-- Pagination -->
        <Pagination
          :currentPage="pagination.current_page"
          :lastPage="pagination.last_page"
          @change-page="goToPage"
        />
      </Card>
    </div>

    <!-- Image Upload Modal -->
    <takeImageModal
      v-if="showImageModal"
      :order_id="currentOrderId"
      type="dealer"
      @close="closeImageModal"
      @complete="handleImageComplete"
    />

    <!-- Confirm Status Change Modal -->
    <ConfirmModal
      v-if="showConfirmModal"
      :order-id="selectedOrderId"
      :status="selectedStatus"
      type="dealer"
      @cancel="closeConfirmModal"
      @confirmed="statusChangedSuccess"
    />
  </DealerLayout>
</template>

<script setup>
import { useToast } from "vue-toast-notification";
import { ref, computed, getCurrentInstance, onMounted } from "vue";
import { useRouter } from "vue-router";
import DealerTotalOrder from "./DealerTotalOrder.vue";
import DealerPending from "./DealerPending.vue";
import DealerDone from "./DealerDone.vue";
import BaseButton from "@/components/BaseButton.vue";
import DealerLayout from "@/layout/DealerLayout.vue";
import { useFetchData } from "@/composables/useFetchData";
import { ArrowUpOnSquareIcon } from "@heroicons/vue/24/outline";
import takeImageModal from "@/backend/operator/takeImageModal.vue";
import ConfirmModal from "@/components/utility/ConfirmModal.vue";
import Pagination from "@/components/Pagination.vue";
import Card from "@/components/Card.vue";
const { appContext } = getCurrentInstance();
const apiBase = appContext.config.globalProperties.$apiBase;

// Modal states
const showImageModal = ref(false);
const showConfirmModal = ref(false);
const currentOrderId = ref(null);
const selectedStatus = ref("");
const selectedOrderId = ref(null);

const pagination = ref({
  current_page: 1,
  last_page: 1,
  per_page: 10,
  total: 0,
});

// Close confirm modal and reset state
const closeConfirmModal = () => {
  showConfirmModal.value = false;
  selectedOrderId.value = null;
  selectedStatus.value = "";
  fetchOrders(pagination.value.current_page);
};

const statusClassMap = {
  7: "text-yellow-500",
  8: "text-green-700",
  9: "text-purple-700",
  10: "text-red-700",
  11: "text-blue-700",
  12: "text-blue-700",
};

// Handle successful status change
const statusChangedSuccess = () => {
  closeConfirmModal();

  // Show success toast
  const toast = useToast();
  toast.success("Order status updated successfully!");

  // Refresh orders after a short delay
  setTimeout(() => {
    fetchOrders(pagination.value.current_page);
  }, 1000);
};

// Open image modal with order ID
const openImageModal = (orderId) => {
  currentOrderId.value = orderId;
  showImageModal.value = true;
};

const clearFiltersAndFetch = () => {
  filters.value = {};
  fetchOrders();
};
// Close image modal
const closeImageModal = () => {
  showImageModal.value = false;
  currentOrderId.value = null;
};

// Handle image upload completion
const handleImageComplete = () => {
  closeImageModal();
  const toast = useToast();
  toast.success("Image uploaded successfully!");

  // Refresh orders after a short delay
  setTimeout(() => {
    fetchOrders(pagination.value.current_page);
  }, 1500);
};

// Summary data
const summary = ref({
  orders: 0, // Will be updated from DealerLayout
  pending: 0, // Will be updated from DealerLayout
  ordersDone: 0,
});

// Demo earnings trend
const earningsTrend = ref([5200, 4800, 6100, 7000, 5300, 6500, 5100]);
const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const maxEarning = computed(() => Math.max(...earningsTrend.value, 1));

const recentOrders = ref([]);

async function fetchOrders(page = 1) {
  let params = [];
  if (filters.value.from) params.push(`date_from=${filters.value.from}`);
  if (filters.value.to) params.push(`date_to=${filters.value.to}`);
  if (filters.value.search) {
    params.push(`search=${encodeURIComponent(filters.value.search)}`);
  }
  if (filters.value.status) {
    params.push(`status=${filters.value.status}`);
  }
  params.push(`page=${page}`);
  params.push(`per_page=${pagination.value.per_page}`);

  const query = params.length ? `?${params.join("&")}` : "";

  const { data, fetchData } = useFetchData(`${apiBase}/dealer/orders${query}`);
  await fetchData({
    body: {
      dashboard: true,
    },
    method: "POST",
  });

  if (data.value && data.value.data) {
    const pageData = data.value.data.data;

    recentOrders.value = (pageData || []).filter((order) => {
      const statusNum = Number(order.order_status);
      return statusNum >= 7;
    });

    (pagination.value.current_page = data.value.data.current_page),
      (pagination.value.last_page = data.value.data.last_page),
      (pagination.value.per_page = data.value.data.per_page),
      (pagination.value.total = data.value.data.total);
  } else {
    recentOrders.value = [];
    pagination.value.current_page = 1;
    pagination.value.last_page = 1;
    pagination.value.per_page = 5;
    pagination.value.total = 0;
  }
}

function goToPage(page) {
  if (page >= 1 && page <= pagination.value.last_page) {
    fetchOrders(page);
  }
}

function showDateOrders(type) {
  const today = new Date();
  const format = (date) => date.toISOString().split("T")[0];

  if (type === "today") {
    const dateStr = format(today);
    filters.value.from = dateStr;
    filters.value.to = dateStr;
  } else if (type === "tomorrow") {
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    const dateStr = format(tomorrow);
    filters.value.from = dateStr;
    filters.value.to = dateStr;
  } else if (type === "next7") {
    const toDate = new Date();
    toDate.setDate(today.getDate() + 6);
    filters.value.from = format(today);
    filters.value.to = format(toDate);
  }
}

const filters = ref({
  search: "",
  from: "",
  to: "",
  status: "",
});

const dateRange = ref("");

function handleDateRangeChange() {
  if (dateRange.value === "today") {
    showDateOrders("today");
  } else if (dateRange.value === "tomorrow") {
    showDateOrders("tomorrow");
  } else if (dateRange.value === "next7") {
    showDateOrders("next7");
  } else if (dateRange.value === "all") {
    filters.value.from = "";
    filters.value.to = "";
  } else {
    filters.value.from = "";
    filters.value.to = "";
  }
}

onMounted(() => {
  fetchOrders();
});
</script>
