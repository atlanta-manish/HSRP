<template>
  <div>
    <component :is="layoutComponent">
      <Card class="shadow-md">
        <h2 class="text-xl font-bold text-black mb-8 flex items-center">
          Notifications
        </h2>

        <!-- Filters Section -->
        <div
          class="flex flex-wrap items-center gap-4 mb-6 bg-gray-100 p-4 rounded-lg shadow-sm"
          style="box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1)"
        >
          <div class="flex flex-col">
            <label
              for="from-date"
              class="text-sm font-medium mb-1 text-gray-700"
            >
              From Date
            </label>
            <input
              id="from-date"
              v-model="filters.from"
              type="date"
              class="border border-gray-300 rounded-md px-4 py-2 w-40"
            />
          </div>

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

          <BaseButton @click="applyFilters" class="px-4 py-2 mt-5">
            Search
          </BaseButton>

          <BaseButton
            @click="resetFilters"
            variant="gray"
            class="px-4 py-2 mt-5"
          >
            Reset
          </BaseButton>
        </div>

        <div class="overflow-x-auto shadow rounded-md">
          <table
            class="min-w-full divide-y divide-gray-200 text-sm text-left bg-white rounded-lg overflow-hidden shadow-sm"
          >
            <thead
              class="bg-gradient-to-r from-blue-100 via-blue-50 to-blue-100 text-gray-700"
            >
              <tr>
                <th
                  scope="col"
                  class="px-6 py-4 font-semibold tracking-wide border"
                >
                  Title
                </th>
                <th
                  scope="col"
                  class="px-6 py-4 font-semibold tracking-wide border"
                >
                  Message
                </th>
                <th
                  scope="col"
                  class="px-6 py-4 font-semibold tracking-wide border"
                >
                  Type
                </th>
                <th
                  scope="col"
                  class="px-6 py-4 font-semibold tracking-wide border"
                >
                  User Info
                </th>
                <th
                  scope="col"
                  class="px-6 py-4 font-semibold tracking-wide border"
                >
                  Date
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 bg-white">
              <tr
                v-for="(notification, index) in notifications"
                :key="index"
                class="hover:bg-yellow-50 transition duration-200 ease-in-out border"
              >
                <td
                  class="px-6 py-4 whitespace-normal font-medium text-gray-900 border"
                >
                  {{ notification.title || "-" }}
                </td>
                <td class="px-6 py-4 text-gray-700 border">
                  {{ notification.message || "-" }}
                </td>
                <td class="px-6 py-4 border">
                  <span
                    class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize"
                    :class="{
                      'bg-green-100 text-green-700':
                        notification.type === 'success',
                      'bg-blue-100 text-blue-700': notification.type === 'info',
                      'bg-yellow-100 text-yellow-700':
                        notification.type === 'warning',
                      'bg-red-100 text-red-700': notification.type === 'error',
                      'bg-gray-100 text-gray-700': ![
                        'success',
                        'info',
                        'warning',
                        'error',
                      ].includes(notification.type),
                    }"
                  >
                    {{ notification.type || "info" }}
                  </span>
                </td>
                <td class="px-6 py-4 text-gray-600 whitespace-pre-line border">
                  <template v-if="notification.sent_by">
                    <span
                      v-for="(part, index) in formatSender(
                        notification.sent_by
                      )"
                      :key="index"
                    >
                      <span class="font-semibold">{{ part.label }}:</span>
                      {{ part.value }}<br />
                    </span>
                  </template>
                  <template v-else> - </template>
                </td>

                <td class="px-6 py-4 text-gray-500 whitespace-nowrap">
                  {{ formatDate(notification.created_at) }}
                </td>
              </tr>

              <tr v-if="!isLoading && notifications.length === 0">
                <td
                  colspan="5"
                  class="px-6 py-6 text-center text-gray-400 font-medium"
                >
                  No notifications found
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="mt-4 flex justify-between items-center">
          <div class="text-sm text-gray-600">
            Showing
            {{ (pagination.current_page - 1) * pagination.per_page + 1 }} to
            {{
              Math.min(
                pagination.current_page * pagination.per_page,
                pagination.total
              )
            }}
            of {{ pagination.total }} entries
          </div>
          <Pagination
            :currentPage="pagination.current_page"
            :lastPage="pagination.last_page"
            @change-page="goToPage"
          />
        </div>
      </Card>
    </component>
  </div>
</template>
<script>
import AdminLayout from "@/layout/AdminLayout.vue";
import DealerLayout from "@/layout/DealerLayout.vue";
import OperatorLayout from "@/layout/OperatorLayout.vue";
import FactoryLayout from "@/layout/FactoryLayout.vue";
import oemlayout from "@/layout/OemLayout.vue";
import PrinterLayout from "@/layout/PrinterLayout.vue";
import AccountLayout from "@/layout/AccountLayout.vue";
import { BellIcon } from "@heroicons/vue/24/outline";
import { useFetchData } from "@/composables/useFetchData";
import Card from "../Card.vue";
import Pagination from "@/components/Pagination.vue";
import BaseButton from "@/components/BaseButton.vue";
import CustomTooltip from "../CustomTooltip.vue";

export default {
  name: "UserNotifications",
  components: {
    AdminLayout,
    DealerLayout,
    OperatorLayout,
    PrinterLayout,
    FactoryLayout,
    AccountLayout,
    oemlayout,
    Card,
    Pagination,
    BaseButton,
    BellIcon,
    CustomTooltip,
  },
  data() {
    return {
      isLoading: false,
      notifications: [],
      userRole: localStorage.getItem("role"),
      error: null,
      filters: {
        from: "",
        to: "",
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
      },
    };
  },
  methods: {
    async fetchNotifications(page = this.pagination.current_page) {
      this.isLoading = true;
      this.pagination.current_page = page;
      this.error = null;

      try {
        const url = `${this.$apiBase}/get-notifications?page=${this.pagination.current_page}&per_page=${this.pagination.per_page}`;
        const { data, fetchData } = useFetchData(url);

        const payload = {};
        if (this.filters.from) payload.start_date = this.filters.from;
        if (this.filters.to) payload.end_date = this.filters.to;

        if (this.filters.from > this.filters.to) {
          this.$toast.error("Starting date cannot be ahead of ending date");
          return;
        }

        await fetchData({
          method: "POST",
          body: payload,
        });

        if (data.value?.status) {
          const responseData = data.value.data;
          if (Array.isArray(responseData?.data)) {
            this.notifications = responseData.data;
          } else if (Array.isArray(responseData)) {
            this.notifications = responseData;
          } else {
            this.notifications = [];
          }

          if (responseData?.current_page) {
            this.pagination = {
              current_page: responseData.current_page,
              last_page: responseData.last_page,
              per_page: responseData.per_page,
              total: responseData.total,
            };
          } else if (Array.isArray(responseData)) {
            this.pagination.total = responseData.length;
            this.pagination.last_page = 1;
          }
        } else {
          this.notifications = [];
          this.error = data.value?.message || "Failed to load notifications";
        }
      } catch (err) {
        console.error("Error fetching notifications:", err);
        this.error = "An error occurred while fetching notifications";
        this.notifications = [];
      } finally {
        this.isLoading = false;
      }
    },
    applyFilters() {
      this.pagination.current_page = 1;
      this.fetchNotifications(1);
    },
    resetFilters() {
      this.filters.from = "";
      this.filters.to = "";
      this.applyFilters();
    },
    goToPage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.fetchNotifications(page);
      }
    },
    formatSender(sentBy) {
      const [name = "", phone = "", address = ""] = sentBy
        .split("||")
        .map((s) => s.trim());
      return [
        { label: "Name", value: name },
        { label: "Phone", value: phone },
        { label: "Address", value: address },
      ];
    },

    formatDate(dateString) {
      if (!dateString) return "-";
      const options = {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      };
      return new Date(dateString).toLocaleDateString("en-US", options);
    },
  },
  mounted() {
    this.fetchNotifications();
  },
  computed: {
    layoutComponent() {
      switch (this.userRole) {
        case "admin":
          return "AdminLayout";
        case "dealer":
        case "rfc":
          return "DealerLayout";
        case "operator":
          return "OperatorLayout";
        case "printer":
          return "PrinterLayout";
        case "factory":
          return "FactoryLayout";
        case "account":
          return "AccountLayout";
        case "oem":
          return "oemlayout";
        default:
          return "AdminLayout";
      }
    },
  },
};
</script>
