<template>
  <SupportLayout>
    <GlobalLoader v-if="isLoading" />

    <TicketAction
      v-if="showActionModal"
      :ticket="currentTicket"
      @close="closeAction"
      @submitted="actionSubmitted"
      @loading="toggleLoading"
      class="animate-fade-in-up"
    />

    <div v-if="!showActionModal" class="mt-4">
      <div
        class="w-full mb-6 bg-white p-6 rounded-lg shadow-md border border-gray-100"
      >
        <div class="w-full grid grid-cols-1 md:grid-cols-4 gap-5">
          <!-- From Date -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >From Date</label
            >
            <input
              type="date"
              v-model="filters.fromDate"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
            />
          </div>

          <!-- To Date -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >To Date</label
            >
            <input
              type="date"
              v-model="filters.toDate"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
            />
          </div>

          <!-- Status -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Status</label
            >
            <select
              v-model="filters.status"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white transition-all duration-200 bg-no-repeat bg-right pr-8"
              :style="{
                backgroundImage:
                  'url(data:image/svg+xml;charset=US-ASCII,svg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2212%22%20height%3D%2212%22%3E%3Cpath%20d%3D%22M3%205%20L6%208%20L9%205%22%20stroke%3D%22%236B7280%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E)',
                backgroundPosition: 'right 0.5rem center',
              }"
            >
              <option value="">All Statuses</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="rejected">Rejected</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <!-- Phone Number -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >User Phone</label
            >
            <input
              type="text"
              v-model="filters.phone"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              placeholder="e.g. 9876543210"
            />
          </div>
        </div>

        <div
          class="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mt-6 pt-4 border-t border-gray-100"
        >
          <div class="bg-gray-50 px-4 py-3 rounded-lg border border-gray-200">
            <span class="text-xs text-gray-500 block mb-1"
              >Ticket ID filter bypasses other filters</span
            >
            <div class="flex items-center gap-2">
              <label class="text-sm font-medium text-gray-700"
                >Ticket ID:</label
              >
              <input
                type="text"
                v-model="filters.ticketId"
                placeholder="e.g. 174947292798514"
                class="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              />
            </div>
          </div>
          <button
            @click="applyFilters"
            class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg shadow-sm transition-all duration-200 flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            Apply Filters
          </button>
        </div>
      </div>

      <div class="overflow-x-auto mb-4">
        <table class="min-w-full divide-y divide-gray-200 rounded-lg shadow-lg">
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Ticket ID
              </th>
              <th
                class="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Title
              </th>
              <th
                class="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Created by
              </th>
              <th
                class="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Priority
              </th>
              <th
                class="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Status
              </th>

              <!-- New columns -->
              <th
                class="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Image
              </th>
              <th
                class="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Document
              </th>

              <th
                class="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Created At
              </th>
              <th
                class="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Description
              </th>
              <th
                class="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr
              v-for="ticket in parsedTickets"
              :key="ticket.id"
              class="hover:bg-gray-50 transition-all duration-150"
            >
              <td class="px-4 py-3 font-mono text-xs text-gray-700">
                {{ ticket.ticket_id }}
              </td>
              <td class="px-4 py-3 font-semibold text-gray-800">
                {{ ticket.title }}
              </td>
              <td class="px-4 py-3 capitalize text-gray-700">
                {{ ticket.created_by_name }}
              </td>
              <td class="px-4 py-3">
                <span :class="priorityClass(ticket.priority)">{{
                  ticket.priority
                }}</span>
              </td>
              <td class="px-4 py-3">
                <span :class="statusClass(ticket.status)">{{
                  ticket.status
                }}</span>
              </td>

              <!-- Image column -->
              <td class="px-4 py-3">
                <a
                  v-if="
                    ticket.document_base64 &&
                    ticket.document_base64.startsWith('data:image')
                  "
                  :href="getBlobUrl(ticket.document_base64)"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    :src="ticket.document_base64"
                    class="w-12 h-12 object-cover rounded cursor-pointer"
                    alt="attachment"
                  />
                </a>
                <span v-else class="text-gray-500">–</span>
              </td>

              <!-- Document column -->
              <td class="px-4 py-3">
                <a
                  v-if="
                    ticket.document_base64 &&
                    ticket.document_base64.startsWith('data:application/pdf')
                  "
                  :href="ticket.document_base64"
                  download
                  class="text-blue-600 hover:underline"
                  >Download PDF</a
                >
                <span v-else class="text-gray-500">–</span>
              </td>

              <td class="px-4 py-3 text-xs text-gray-600">
                {{ this.$formatTicketDate(ticket.created_at) }}
              </td>
              <td class="px-4 py-3 text-sm text-gray-700 line-clamp-2">
                {{ ticket.description }}
              </td>
              <td class="px-4 py-3 text-sm text-gray-700">
                <EyeIcon
                  class="w-5 h-5 text-blue-600 hover:text-blue-800 cursor-pointer"
                  @click="openActionModal(ticket)"
                />
              </td>
            </tr>

            <tr v-if="parsedTickets.length === 0">
              <!-- colspan now 10 (original 8 + 2 new) -->
              <td colspan="10" class="text-center py-8 text-gray-500">
                No tickets available
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <Pagination
        :currentPage="pagination.current_page"
        :lastPage="pagination.last_page"
        @change-page="goToPage"
      />
    </div>
  </SupportLayout>
</template>
<script>
import SupportLayout from "@/layout/SupportLayout.vue";
import { useFetchData } from "@/composables/useFetchData";
import GlobalLoader from "@/components/GlobalLoader.vue";
import { EyeIcon } from "@heroicons/vue/24/outline";
import Pagination from "@/components/Pagination.vue";
import TicketAction from "@/components/TicketAction.vue";
import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

export default {
  data() {
    return {
      showActionModal: false,
      currentTicket: null,
      isLoading: false,

      tickets: [],
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
      },
      filters: {
        fromDate: "",
        toDate: "",
        status: "",
        ticketId: "",
        phone: "",
      },
    };
  },
  components: {
    SupportLayout,
    GlobalLoader,
    EyeIcon,
    Pagination,
    TicketAction,
  },
  computed: {
    parsedTickets() {
      if (!Array.isArray(this.tickets) || this.tickets.length === 0) {
        return [];
      }

      return this.tickets.map((ticket) => {
        let msg = { title: "", description: "" };
        try {
          msg = JSON.parse(ticket.message || "{}");
        } catch (e) {}
        return {
          ...ticket,
          title: msg.title || "",
          description: msg.description || "",
        };
      });
    },
  },
  async mounted() {
    await this.getTickets();
  },
  methods: {
    goToPage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.getTickets(page);
      }
    },
    getBlobUrl(base64) {
      const arr = base64.split(",");
      const mime = arr[0].match(/:(.*?);/)[1];
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      const blob = new Blob([u8arr], { type: mime });
      return URL.createObjectURL(blob);
    },
    applyFilters() {
      if (this.filters.fromDate > this.filters.toDate) {
        alert("From date should be less than To date");
        return;
      }
      this.getTickets();
    },
    closeAction() {
      this.showActionModal = false;
    },
    actionSubmitted() {
      this.showActionModal = false;
      this.getTickets();
    },
    toggleLoading(status) {
      this.isLoading = status;
    },
    async submitTicketAction() {
      this.isLoading = true;

      try {
        const { data, fetchData } = useFetchData(
          `${this.$apiBase}/support/ticket-action`
        );
        await fetchData({
          method: "POST",
          body: {
            id: this.currentTicket.id,
            status: this.currentTicket.status,
            priority: this.currentTicket.priority,
            remarks: this.currentTicket.remarks,
          },
        });

        if (data.value.status) {
          Toastify({
            text: "Ticket action submitted successfully!",
            duration: 3000,
            backgroundColor: "#22c55e",
          }).showToast();
          this.showActionModal = false;
          await this.getTickets();
        }
      } catch (err) {
        Toastify({
          text: "Failed to submit ticket action.",
          duration: 3000,
          backgroundColor: "#ef4444",
        }).showToast();
      } finally {
        this.isLoading = false;
      }
    },
    changePage(pageNumber) {
      this.isLoading = true;
      this.currentPage = pageNumber;
      this.getTickets();
    },
    openActionModal(ticket) {
      this.showActionModal = true;
      this.currentTicket = ticket;
    },
    async getTickets(page = 1) {
      this.isLoading = true;
      let params = [];
      try {
        params.push(`page=${page}`);
        params.push(`per_page=${this.pagination.per_page}`);
        const query = params.length ? `?${params.join("&")}` : "";
        const { data, fetchData } = useFetchData(
          `${this.$apiBase}/support/get-tickets${query}`
        );
        await fetchData({
          method: "POST",
          body: {
            fromDate: this.filters.fromDate,
            toDate: this.filters.toDate,
            status: this.filters.status,
            ticketId: this.filters.ticketId,
            phone: this.filters.phone,
          },
        });
        console.log(data.value, "data value");
        if (data.value.status) {
          this.tickets = data.value.data.data;
          this.pagination = {
            current_page: data.value.data.current_page,
            last_page: data.value.data.last_page,
            per_page: data.value.data.per_page,
            total: data.value.data.total,
          };
        } else {
          this.tickets = [];
          this.pagination = {
            current_page: 1,
            last_page: 1,
            per_page: 10,
            total: 0,
          };
        }
      } catch (error) {
        this.isLoading = false;
        console.error("Failed to fetch tickets:", error);
        this.tickets = [];
      } finally {
        this.isLoading = false;
      }
    },
    statusClass(status) {
      switch (status) {
        case "open":
          return "inline-block px-2 py-1 rounded bg-green-100 text-green-800 text-xs font-bold";
        case "closed":
          return "inline-block px-2 py-1 rounded bg-gray-200 text-gray-800 text-xs font-bold";
        case "in_progress":
          return "inline-block px-2 py-1 rounded bg-blue-100 text-blue-800 text-xs font-bold";
        default:
          return "inline-block px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs font-bold";
      }
    },
    priorityClass(priority) {
      switch (priority) {
        case "high":
          return "inline-block px-2 py-1 rounded bg-red-100 text-red-800 text-xs font-bold";
        case "medium":
          return "inline-block px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs font-bold";
        case "low":
          return "inline-block px-2 py-1 rounded bg-blue-100 text-blue-800 text-xs font-bold";
        default:
          return "inline-block px-2 py-1 rounded bg-gray-100 text-gray-800 text-xs font-bold";
      }
    },
  },
};
</script>
