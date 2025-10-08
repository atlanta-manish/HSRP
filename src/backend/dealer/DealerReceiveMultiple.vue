<template>
  <DealerLayout>
    <div
      class="w-lg mx-auto bg-white rounded-lg shadow-lg p-6 border border-gray-100"
    >
      <h2 class="text-2xl font-bold mb-6 text-gray-700">
        Receive Multiple Orders
      </h2>
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-medium text-gray-700 pt-5 px-5">
          Dispatched Orders
        </h3>
        <button
          v-if="selectedOrders.length"
          @click="showBulkReceiveModal = true"
          class="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700"
        >
          Receive All ({{ selectedOrders.length }})
        </button>
      </div>

      <div v-if="isLoading" class="flex justify-center items-center py-12">
        <div
          class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
        ></div>
      </div>

      <div
        v-else-if="error"
        class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6"
      >
        {{ error }}
      </div>

      <div v-else class="overflow-x-auto rounded-lg shadow-lg">
        <table class="min-w-full table-auto overflow-hidden rounded-lg">
          <thead class="bg-blue-200">
            <tr>
              <th class="px-4 py-3 border-b text-sm text-gray-700">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  @change="toggleSelectAll"
                />
              </th>
              <th
                class="px-4 py-3 border-b font-semibold text-gray-700 text-sm"
              >
                Order ID
              </th>
              <th
                class="px-4 py-3 border-b font-semibold text-gray-700 text-sm"
              >
                Customer
              </th>
              <th
                class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-center"
              >
                Amount
              </th>
              <th
                class="px-4 py-3 border-b font-semibold text-gray-700 text-sm text-center"
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr
              v-for="order in orders"
              :key="order.hsrp_request_id"
              class="hover:bg-gray-50"
            >
              <td class="px-4 py-3 text-center">
                <input
                  type="checkbox"
                  :value="order.hsrp_request_id"
                  v-model="selectedOrders"
                />
              </td>
              <td class="px-4 py-3 text-sm text-gray-700 text-center">
                {{ order.order_id || "N/A" }}
              </td>
              <td class="px-4 py-3 text-sm text-gray-700 text-center">
                <div class="font-medium">{{ order.name || "N/A" }}</div>
                <div class="text-gray-500 text-xs">{{ order.phone || "" }}</div>
              </td>
              <td class="px-4 py-3 text-sm text-gray-700 text-center">
                ₹{{ order.total ? order.total : "0.00" }}
              </td>
              <td class="px-4 py-3 text-sm text-center">
                <span
                  class="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700"
                >
                  {{
                    order.order_status == "11" ? "Dispatched by Printer" : "-"
                  }}
                </span>
              </td>
            </tr>
            <tr v-if="!isLoading && orders.length === 0">
              <td colspan="5" class="px-4 py-8 text-center text-gray-500">
                No dispatched orders found
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Modal -->
        <div
          v-if="showBulkReceiveModal"
          class="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50"
        >
          <div class="bg-white p-6 rounded-lg w-full max-w-md shadow-xl">
            <h3 class="text-lg font-semibold mb-4">Confirm Bulk Receive</h3>
            <p class="mb-4">
              Are you sure you want to mark {{ selectedOrders.length }} order(s)
              as received?
            </p>

            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Contact Name</label
              >
              <input
                v-model="contactName"
                type="text"
                class="w-full border rounded px-3 py-2"
                placeholder="Enter name"
                minlength="3"
                required
              />
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Phone Number</label
              >
              <input
                v-model="contactPhone"
                type="tel"
                class="w-full border rounded px-3 py-2"
                placeholder="Enter phone"
                pattern="\d{10}"
                maxlength="10"
                required
              />
            </div>

            <div class="flex justify-end space-x-2">
              <button
                @click="showBulkReceiveModal = false"
                class="px-4 py-2 bg-gray-300 text-gray-700 rounded-md"
              >
                No
              </button>
              <button
                @click="confirmBulkReceive"
                class="px-4 py-2 bg-green-600 text-white rounded-md"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </DealerLayout>
</template>

<script>
import { useRouter } from "vue-router";
import { useFetchData } from "@/composables/useFetchData";
import DealerLayout from "@/layout/DealerLayout.vue";

export default {
  name: "DealerReceiveMultiple",
  components: {
    DealerLayout,
  },
  data() {
    return {
      orders: [],
      selectedOrders: [],
      isLoading: true,
      isBulkUpdating: false,
      showBulkReceiveModal: false,
      error: null,
      contactName: "",
      contactPhone: "",
    };
  },
  computed: {
    allSelected: {
      get() {
        return (
          this.orders.length > 0 &&
          this.selectedOrders.length ===
            this.orders.map((o) => o.hsrp_request_id).length
        );
      },
      set(value) {
        this.selectedOrders = value
          ? this.orders.map((order) => order.hsrp_request_id)
          : [];
      },
    },
  },
  watch: {
    orders() {
      this.selectedOrders = [];
    },
  },
  created() {
    this.fetchOrders();
  },
  methods: {
    toggleSelectAll() {
      this.allSelected = !this.allSelected;
    },

    async fetchOrders() {
      this.isLoading = true;
      this.error = null;

      try {
        const { data, fetchData } = useFetchData(
          `${this.$apiBase}/dealer/orders`
        );
        await fetchData({ method: "POST", body: { status: "11" } });
        if (data.value && data.value.data) {
          this.orders = data.value.data.data || [];
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
        this.error = "Failed to load orders. Please try again later.";
      } finally {
        this.isLoading = false;
      }
    },

    async confirmBulkReceive() {
      if (this.selectedOrders.length === 0) {
        this.showBulkReceiveModal = false;
        return;
      }

      if (
        this.contactName.trim().length < 3 ||
        !/^\d{10}$/.test(this.contactPhone)
      ) {
        this.$toast.error(
          "Please enter a valid name and 10-digit phone number."
        );
        return;
      }

      this.isBulkUpdating = true;

      try {
        const { fetchData } = useFetchData(
          `${this.$apiBase}/dealer/order/receive-multiple`
        );
        await fetchData({
          method: "POST",
          body: {
            hsrp_request_ids: this.selectedOrders,
            status: "8",
            contact_name: this.contactName,
            contact_phone: this.contactPhone,
          },
        });

        await this.fetchOrders();
        this.$toast.success(`orders marked as received successfully`);
        this.selectedOrders = [];
        this.contactName = "";
        this.contactPhone = "";
        this.showBulkReceiveModal = false;
      } catch (err) {
        console.error("Error updating orders:", err);
        this.$toast.error("Failed to update orders. Please try again.");
      } finally {
        this.isBulkUpdating = false;
      }
    },
  },
};
</script>
