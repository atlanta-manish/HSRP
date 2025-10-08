<template>
  <div>
    <component :is="layoutComponent">
      <Card title="" widthClass="max-w-7xl mx-auto shadow-lg">
        <div
          class="flex flex-wrap items-center gap-4 mb-6"
          :class="showPreviousTickets ? 'justify-between' : 'justify-around'"
        >
          <h2 class="text-2xl font-bold text-gray-700">
            Create Support Ticket
          </h2>

          <BaseButton @click="toggleTickets">
            {{
              showPreviousTickets ? "Raise Support Ticket" : "Previous Tickets"
            }}
          </BaseButton>
        </div>

        <div class="max-w-4xl mx-auto p-8" v-if="!showPreviousTickets">
          <form @submit.prevent="submitTicket" class="space-y-7">
            <!-- Subject -->
            <div class="transition-all duration-300 hover:translate-y-[-2px]">
              <BaseInput
                id="title"
                label="Subject"
                v-model="form.title"
                placeholder="Enter a brief title for your issue"
                required
              />
            </div>

            <!-- Description -->
            <div class="transition-all duration-300 hover:translate-y-[-2px]">
              <BaseTextarea
                id="description"
                label="Description"
                v-model="form.description"
                placeholder="Describe the issue in detail"
                :rows="5"
                required
              />
            </div>

            <!-- Upload Document -->
            <div class="transition-all duration-300 hover:translate-y-[-2px]">
              <label
                for="file"
                class="block text-sm font-semibold text-gray-700 mb-2"
                >Attach an image or PDF</label
              >
              <div class="mt-1 flex items-center justify-center w-full">
                <label
                  for="file"
                  class="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-all duration-200"
                >
                  <div
                    class="flex flex-col items-center justify-center pt-5 pb-6"
                  >
                    <svg
                      class="w-8 h-8 mb-3 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      ></path>
                    </svg>
                    <p class="mb-1 text-sm text-gray-500">
                      Click to upload or drag and drop
                    </p>
                    <p class="text-xs text-gray-500">Images or PDF (max 5MB)</p>
                    <p
                      v-if="selectedFile !== null"
                      class="text-xs text-green-500"
                    >
                      {{ selectedFile.name }}
                    </p>
                  </div>
                  <input
                    @change="handleChange"
                    id="file"
                    type="file"
                    class="hidden"
                    ref="fileInput"
                    accept=".jpg, .jpeg, .png, .gif, .bmp, .webp, .tiff, .svg, .pdf"
                  />
                </label>
              </div>
            </div>

            <!-- Submit Button -->
            <div class="pt-3 flex justify-center">
              <BaseButton type="submit" v-if="showSubmitButton">
                Submit Ticket
              </BaseButton>
            </div>
          </form>
        </div>

        <div class="mt-8" v-if="showPreviousTickets && !showTicketModal">
          <!-- <h3 class="text-xl font-semibold text-blue-700 mb-4 flex items-center">
                        <Bars3Icon class="h-5 w-5 mr-2" />
                        Previous Tickets
                    </h3> -->
          <div
            class="flex flex-col gap-4 mb-6 bg-gray-100 p-4 rounded-lg shadow-sm"
            style="box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1)"
          >
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4">
              <!-- From Date -->
              <div>
                <label
                  for="fromDate"
                  class="block text-sm font-medium text-dark mb-1"
                >
                  From Date
                </label>
                <input
                  v-model="filters.fromDate"
                  type="date"
                  id="fromDate"
                  class="w-full border border-blue-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <!-- To Date -->
              <div>
                <label
                  for="toDate"
                  class="block text-sm font-medium text-dark mb-1"
                >
                  To Date
                </label>
                <input
                  v-model="filters.toDate"
                  type="date"
                  id="toDate"
                  class="w-full border border-blue-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <!-- Status Dropdown -->
              <div>
                <label
                  for="status"
                  class="block text-sm font-medium text-dark mb-1"
                >
                  Status
                </label>
                <select
                  v-model="filters.status"
                  id="status"
                  class="w-full border border-blue-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All</option>
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="closed">Closed</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <!-- Search Button -->
              <div class="flex items-end">
                <BaseButton class="w-full" @click="filterTickets"
                  >Search</BaseButton
                >
              </div>
            </div>

            <!-- Raise Ticket / Previous Tickets Button -->
          </div>

          <div class="overflow-x-auto rounded-xl shadow">
            <table class="min-w-full bg-white">
              <thead
                class="bg-blue-50 text-gray-700 hidden md:table-header-group"
              >
                <tr>
                  <th
                    class="py-3 px-4 md:px-6 text-left text-sm font-semibold border"
                  >
                    Ticket ID
                  </th>
                  <th
                    class="py-3 px-4 md:px-6 text-left text-sm font-semibold border"
                  >
                    Message
                  </th>
                  <th
                    class="py-3 px-4 md:px-6 text-left text-sm font-semibold border"
                  >
                    Status
                  </th>
                  <th
                    class="py-3 px-4 md:px-6 text-left text-sm font-semibold border"
                  >
                    Raised at
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  v-if="tickets && tickets.length === 0"
                  class="hover:bg-gray-50"
                >
                  <td colspan="4" class="py-4 px-6 text-center text-gray-500">
                    No tickets found
                  </td>
                </tr>
                <tr
                  v-for="ticket in tickets"
                  :key="ticket.id"
                  class="block md:table-row hover:bg-gray-50 transition-colors cursor-pointer"
                  @click="showTicket(ticket)"
                >
                  <!-- Ticket ID -->
                  <td
                    class="block border md:table-cell py-2 px-4 md:px-6 text-sm font-medium text-gray-900 before:content-['Ticket_ID:'] md:before:content-none before:block before:text-xs before:font-semibold before:text-gray-500"
                  >
                    #{{ ticket.ticket_id }}
                  </td>

                  <!-- Message -->
                  <td
                    class="block border md:table-cell py-2 px-4 md:px-6 text-sm text-gray-700 max-w-xs whitespace-normal break-words before:content-['Message:'] md:before:content-none before:block before:text-xs before:font-semibold before:text-gray-500"
                  >
                    <p class="font-bold text-gray-800">
                      {{ JSON.parse(ticket.message).title }}
                    </p>
                    <div class="text-gray-600 mt-1 space-y-1">
                      <p
                        v-for="(chunk, index) in chunkDescription(
                          JSON.parse(ticket.message).description
                        )"
                        :key="index"
                      >
                        {{ chunk }}
                      </p>
                    </div>
                  </td>

                  <!-- Status -->
                  <td
                    class="block border md:table-cell py-2 px-4 md:px-6 before:content-['Status:'] md:before:content-none before:block before:text-xs before:font-semibold before:text-gray-500"
                  >
                    <span
                      :class="{
                        'inline-block px-2 py-1 text-xs font-medium rounded-full': true,
                        'bg-yellow-100 text-yellow-800':
                          ticket.status === 'open',
                        'bg-green-100 text-green-800':
                          ticket.status === 'in_progress',
                        'bg-blue-100 text-blue-800': ticket.status === 'closed',
                        'bg-red-100 text-red-800': ticket.status === 'rejected',
                      }"
                    >
                      {{
                        $capitalize(ticket.status) == "In_progress"
                          ? "In Progress"
                          : $capitalize(ticket.status)
                      }}
                    </span>
                  </td>

                  <!-- Created at -->
                  <td
                    class="block border md:table-cell py-2 px-4 md:px-6 text-sm text-gray-700 max-w-xs whitespace-normal break-words before:content-['Raised_at:'] md:before:content-none before:block before:text-xs before:font-semibold before:text-gray-500"
                  >
                    {{ this.$formatTicketDate(ticket.created_at) }}
                  </td>
                </tr>
              </tbody>
            </table>

            <!-- Pagination stays same -->
            <Pagination
              :currentPage="pagination.current_page"
              :lastPage="pagination.last_page"
              @change-page="goToPage"
              class="mb-4"
            />
          </div>
        </div>

        <div
          v-if="showTicketModal"
          class="flex items-center justify-center mt-5"
        >
          <div
            class="bg-white rounded-lg shadow-xl w-full mx-4 overflow-hidden"
          >
            <div
              class="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4 w-full"
            >
              <div class="flex justify-between items-center">
                <h3 class="text-xl font-bold text-white">Ticket Details</h3>
                <button
                  @click="showTicketModal = false"
                  class="text-white hover:text-gray-200 focus:outline-none"
                >
                  <ArrowLeftIcon class="h-5 w-5 inline mr-2" />Go Back
                </button>
              </div>
            </div>
            <div class="p-6 space-y-4">
              <div class="flex items-center justify-between">
                <span
                  class="text-xs font-semibold bg-blue-100 text-blue-800 px-3 py-1 rounded-full"
                >
                  {{ selectedTicket?.category || "General" }}
                </span>
                <span class="text-sm text-black"
                  >Ticket #{{ selectedTicket?.ticket_id }}</span
                >
              </div>
              <div>
                <h4 class="font-bold text-gray-900 text-lg">
                  {{ JSON.parse(selectedTicket.message).title }}
                </h4>
                <p class="mt-2 text-gray-700 whitespace-pre-wrap">
                  {{ JSON.parse(selectedTicket.message).description }}
                </p>
              </div>
              <div
                class="flex justify-between items-center pt-4 border-t border-gray-200"
              >
                <span class="text-sm text-gray-600"
                  >Created:
                  {{ this.$formatTicketDate(selectedTicket?.created_at) }}</span
                >
                <span
                  :class="{
                    'px-2 py-1 text-xs font-medium rounded-full': true,
                    'bg-yellow-100 text-yellow-800':
                      selectedTicket?.status === 'open',
                    'bg-green-100 text-green-800':
                      selectedTicket?.status === 'in_progress',
                    'bg-blue-100 text-blue-800':
                      selectedTicket?.status === 'closed',
                    'bg-red-100 text-red-800':
                      selectedTicket?.status === 'rejected',
                  }"
                >
                  {{
                    $capitalize(selectedTicket?.status) == "In_progress"
                      ? "In Progress"
                      : $capitalize(selectedTicket?.status)
                  }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </component>
  </div>
</template>
<script>
import DealerLayout from "@/layout/DealerLayout.vue";
import PrinterLayout from "@/layout/PrinterLayout.vue";
import OperatorLayout from "@/layout/OperatorLayout.vue";
import oemlayout from "@/layout/OemLayout.vue";
import AdminLayout from "@/layout/AdminLayout.vue";
import AccountLayout from "@/layout/AccountLayout.vue";
import { useFetchData } from "@/composables/useFetchData";
import Pagination from "@/components/Pagination.vue";
import GlobalLoader from "../GlobalLoader.vue";
import BaseButton from "../BaseButton.vue";
import BaseInput from "../BaseInput.vue";
import Card from "../Card.vue";
import {
  InformationCircleIcon,
  Bars3Icon,
  ArrowLeftIcon,
} from "@heroicons/vue/24/outline";
import BaseTextarea from "../BaseTextarea.vue";

export default {
  components: {
    PrinterLayout,
    DealerLayout,
    OperatorLayout,
    AdminLayout,
    AccountLayout,
    oemlayout,
    Pagination,
    GlobalLoader,
    BaseButton,
    InformationCircleIcon,
    Bars3Icon,
    ArrowLeftIcon,
    Card,
    BaseInput,
    BaseTextarea,
  },
  data() {
    return {
      showSubmitButton: true,
      filters: {
        fromDate: "",
        toDate: "",
        status: "",
      },
      isLoading: false,
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
      },
      showPreviousTickets: true,
      showTicketModal: false,
      selectedTicket: null,
      role: localStorage.getItem("role"),
      form: {
        title: "",
        description: "",
      },
      tickets: {},
      selectedFile: null,
    };
  },
  methods: {
    toggleTickets() {
      this.showPreviousTickets = !this.showPreviousTickets;
      this.showTicketModal = false;
    },
    goToPage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.getTickets(page);
      }
    },
    filterTickets() {
      if (this.filters.fromDate > this.filters.toDate) {
        this.$toast.error("From date should be less than To date");
        return;
      }
      this.getTickets();
    },

    changePage(pageNumber) {
      this.pagination.current_page = pageNumber;
      this.getTickets();
    },

    showTicket(ticket) {
      this.selectedTicket = ticket;
      this.showTicketModal = true;
    },

    chunkDescription(text) {
      if (text.length > 200) {
        text = text.substring(0, 200) + "....";
      }
      if (!text) return [];
      return text
        .split(" ")
        .reduce((acc, word, i) => {
          const index = Math.floor(i / 20);
          acc[index] = acc[index] || [];
          acc[index].push(word);
          return acc;
        }, [])
        .map((words) => words.join(" "));
    },

    handleChange(event) {
      const file = event.target.files[0];
      if (file.size > 5_000_000) {
        this.$toast.error("File must be less than 5 MB");
        event.target.value = "";
        this.selectedFile = null;
      } else {
        this.selectedFile = file;
        this.$toast.success("File uploaded successfully");
      }
    },

    async getTickets(page = 1) {
      this.isLoading = true;
      let params = [];
      params.push(`page=${page}`);
      params.push(`per_page=${this.pagination.per_page}`);
      const query = params.length ? `?${params.join("&")}` : "";
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/get-tickets${query}`
      );
      await fetchData({
        method: "POST",
        body: {
          status: this.filters.status,
          from: this.filters.fromDate,
          to: this.filters.toDate,
        },
      });
      console.log(data.value, "dataa");
      if (data.value && data.value.status) {
        this.pagination = {
          current_page: data.value.data.current_page,
          last_page: data.value.data.last_page,
          per_page: data.value.data.per_page,
          total: data.value.data.total,
        };
        this.isLoading = false;
        this.tickets = data.value.data.data;
      } else {
        this.pagination = {
          current_page: 1,
          last_page: 1,
          per_page: 10,
          total: 0,
        };
        this.isLoading = false;
        this.tickets = {};
      }
    },

    async submitTicket() {
      this.showSubmitButton = false;
      if (!this.form.title || !this.form.description) {
        this.$toast.error("Please provide both a title and a description.");
        return;
      }

      this.isLoading = true;
      if (this.form.title === "" || this.form.description === "") {
        this.isLoading = false;
        alert(
          "Please provide both a title and a detailed description of your issue before submitting the ticket."
        );
        return;
      } else {
        try {
          const formData = new FormData();
          formData.append("title", this.form.title);
          formData.append("description", this.form.description);
          formData.append("file", this.selectedFile);
          const { data, fetchData } = useFetchData(
            `${this.$apiBase}/submit-ticket`
          );

          await fetchData({
            method: "POST",
            body: formData,
          });

          if (data.value && data.value.data) {
            navigator.clipboard.writeText(data.value.data);
            this.$toast.success("Ticket submitted successfully!");
          }
          setTimeout(() => {
            this.form = {
              title: "",
              description: "",
            };
            this.$refs.fileInput.value = "";
            this.selectedFile = null;
            this.showPreviousTickets = true;
            this.getTickets();
          }, 100);
        } catch (err) {
          Toastify({
            text: "An error occurred. Please try again.",
            backgroundColor: "#ef4444",
            className: "toast-error",
            duration: 3000,
          }).showToast();
        } finally {
          this.isLoading = false;
          this.showSubmitButton = true;
        }
      }
    },

    resetForm() {
      this.form.title = "";
      this.form.description = "";
      this.selectedFile = null;
      this.showTicketModal = false;
      if (this.$refs.fileInput) this.$refs.fileInput.value = "";
    },
  },

  mounted() {
    this.getTickets();
  },

  computed: {
    layoutComponent() {
      switch (this.role) {
        case "admin":
          return AdminLayout;
        case "dealer":
          return DealerLayout;
        case "rfc":
          return DealerLayout;
        case "printer":
          return PrinterLayout;
        case "operator":
          return OperatorLayout;
        case "account":
          return AccountLayout;
        case "oem":
          return oemlayout;
        default:
          return "div";
      }
    },
  },
};
</script>
