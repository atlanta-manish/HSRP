<template>
  <AdminLayout>
    <div class="mx-auto bg-white rounded-xl shadow p-6">
      <h2 class="text-2xl font-bold mb-4 text-gray-700">Member List</h2>

      <!-- Filters -->
      <div
        class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm"
      >
        <input
          v-model="filters.search"
          type="text"
          placeholder="Search by member id, name or phone"
          class="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
        <input
          v-model="filters.from"
          type="date"
          class="border border-gray-300 rounded-md px-4 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
        <input
          v-model="filters.to"
          type="date"
          class="border border-gray-300 rounded-md px-4 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
        <select
          v-model="filters.role"
          class="border border-gray-300 rounded-md px-4 py-2 w-44 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        >
          <option value="">Select Role</option>
          <option value="client">Client</option>
          <option value="dealer">Dealer</option>
          <option value="operator">Operator</option>
          <option value="admin">Admin</option>
          <option value="support">Support</option>
          <option value="printer">Printer</option>
          <option value="account">Account</option>
          <option value="oem">OEM</option>
        </select>
        <select
          v-model="filters.status"
          class="border border-gray-300 rounded-md px-4 py-2 w-44 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        >
          <option value="">Select Status</option>
          <option value="pending">Pending</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="suspended">Suspended</option>
          <option value="rejected">Rejected</option>
        </select>
        <button
          class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          @click="fetchMembers(1)"
        >
          Search
        </button>
        <button
          class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
          @click="resetFilters"
        >
          Reset
        </button>
        <ExportButtons
          :data="exportData"
          :columns="exportColumns"
          fileName="Orders Done"
        />
      </div>

      <!-- Status Change Message -->
      <transition name="fade">
        <div
          v-if="statusChangeMessage"
          class="flex items-center mb-6 px-5 py-3 rounded-lg shadow-sm border max-w-xl mx-auto"
          :class="
            statusChangeSuccess
              ? 'bg-green-50 border-green-300 text-green-800'
              : 'bg-red-50 border-red-300 text-red-800'
          "
          role="alert"
        >
          <svg
            v-if="statusChangeSuccess"
            class="w-6 h-6 mr-3 flex-shrink-0 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <svg
            v-else
            class="w-6 h-6 mr-3 flex-shrink-0 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
          <p class="flex-1 font-semibold text-sm sm:text-base">
            {{ statusChangeMessage }}
          </p>
          <button
            @click="statusChangeMessage = ''"
            class="ml-4 text-gray-400 hover:text-gray-600 focus:outline-none"
            aria-label="Dismiss notification"
            title="Dismiss"
          >
            &times;
          </button>
        </div>
      </transition>

      <!-- Table -->
      <div class="overflow-x-auto rounded-md">
        <table class="min-w-full table-auto border rounded-md">
          <thead class="bg-blue-50">
            <tr>
              <th class="px-4 py-2 border text-center">ID</th>
              <th class="px-4 py-2 border text-center">Name</th>
              <th class="px-4 py-2 border text-center">Phone</th>
              <th class="px-4 py-2 border text-center">Email</th>

              <th class="px-4 py-2 border text-center">Role</th>
              <th class="px-4 py-2 border text-center">Registered</th>
              <th class="px-4 py-2 border text-center">Action</th>
              <th class="px-4 py-2 border text-center">View</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(member, idx) in members" :key="member.id">
              <!-- <td class="px-4 py-2 border text-center">{{ (pagination.current_page - 1) * pagination.per_page + idx +
                                1 }}</td> -->
              <td class="px-4 py-2 border text-center">
                {{ member.user_code }}
              </td>
              <td class="px-4 py-2 border text-center">{{ member.name }}</td>
              <td class="px-4 py-2 border text-center">{{ member.phone }}</td>
              <td class="px-4 py-2 border text-center">{{ member.email }}</td>

              <td class="px-4 py-2 border text-center">
                {{ $capitalize(member.role) }}
              </td>
              <td class="px-4 py-2 border text-center">
                {{ formatDate(member.created_at) }}
              </td>
              <td class="px-4 py-2 border text-center">
                <span
                  :class="{
                    'text-green-600 font-semibold': member.status === 'active',
                    'text-red-600 font-semibold': member.status !== 'active',
                  }"
                >
                  {{ $capitalize(member.status) }}
                </span>
                <button
                  class="ml-2 px-2 py-2 rounded-full text-green-500 text-xs hover:bg-gray-100"
                  @click="openStatusModal(member)"
                >
                  <PencilSquareIcon class="w-5 h-5" />
                </button>
              </td>
              <td class="px-4 py-2 border text-center">
                <button
                  class="text-green-600 hover:underline mr-2 px-2 py-2 rounded-full hover:bg-gray-100"
                  @click="openDetailsModal(member)"
                >
                  <EyeIcon class="w-5 h-5" />
                </button>
              </td>
            </tr>
            <tr v-if="members.length === 0">
              <td colspan="8" class="text-center text-gray-500 py-4">
                No members found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Controls -->
      <Pagination
        :currentPage="pagination.current_page"
        :lastPage="pagination.last_page"
        @change-page="goToPage"
      />

      <!-- Status Change Modal -->
      <div
        v-if="showStatusModal"
        class="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-40"
      >
        <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
          <h3 class="text-xl font-bold mb-4 text-blue-800">
            Change Member Status
          </h3>
          <form @submit.prevent="confirmStatusChange">
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Select Status:</label
              >
              <select
                v-model="statusTarget.status"
                class="border rounded px-3 py-2 w-full"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
                <option value="suspended">Suspended</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Enter password to confirm:</label
              >
              <input
                v-model="password"
                type="password"
                class="border rounded px-3 py-2 w-full"
                placeholder="Password"
                :class="{
                  'border-red-500 focus:border-red-600 focus:ring-red-500':
                    statusError,
                }"
              />
              <p
                v-if="statusError"
                class="mt-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-1"
                role="alert"
              >
                {{ statusError }}
              </p>
            </div>
            <div class="flex justify-end gap-2">
              <button
                type="button"
                class="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                @click="closeStatusModal"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 rounded bg-blue-700 text-white hover:bg-blue-800"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>

      <ReusableModal
        :show="showDetailsModal"
        size="xl"
        title=""
        @close="closeDetailsModal"
      >
        <div class="flex flex-col items-center mb-6">
          <div
            class="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-600 shadow"
          >
            {{ detailsTarget.name ? detailsTarget.name.charAt(0) : "?" }}
          </div>
          <h3 class="text-2xl font-bold mt-4 text-gray-800">
            {{ detailsTarget.name }}
          </h3>
          <div class="text-sm text-gray-500">{{ detailsTarget.email }}</div>
        </div>

        <div class="space-y-3 mb-4">
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Phone:</span>
            <span class="text-gray-800">{{ detailsTarget.phone }}</span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Role:</span>
            <span
              class="capitalize px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs font-semibold"
              >{{ detailsTarget.role }}</span
            >
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Status:</span>
            <span
              :class="{
                'bg-green-50 text-green-700': detailsTarget.status === 'active',
                'bg-yellow-50 text-yellow-700':
                  detailsTarget.status === 'pending',
                'bg-red-50 text-red-700': [
                  'inactive',
                  'suspended',
                  'rejected',
                ].includes(detailsTarget.status),
              }"
              class="px-2 py-1 rounded text-xs font-semibold capitalize"
            >
              {{ detailsTarget.status }}
            </span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Registered:</span>
            <span class="text-gray-800">{{
              formatDate(detailsTarget.created_at)
            }}</span>
          </div>
        </div>

        <!-- Dealer Details -->

        <div class="space-y-3 mb-4 mt-4" v-if="detailsTarget.dealer_detail">
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Company:</span>
            <span class="text-gray-800">{{
              detailsTarget.dealer_detail.company
            }}</span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700"
              >Establishment Year:</span
            >
            <span class="text-gray-800">{{
              detailsTarget.dealer_detail.estd
            }}</span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Address:</span>
            <span class="text-gray-800">{{
              detailsTarget.dealer_detail.address
            }}</span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Business Type:</span>
            <span class="text-gray-800">{{
              detailsTarget.dealer_detail.business_type
            }}</span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700"
              >Employee Number:</span
            >
            <span class="text-gray-800">{{
              detailsTarget.dealer_detail.employee_no
            }}</span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">GSTIN:</span>
            <span class="text-gray-800">{{
              detailsTarget.dealer_detail.gstin
            }}</span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Owner:</span>
            <span class="text-gray-800">{{
              detailsTarget.dealer_detail.owner
            }}</span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700"
              >Alternate Phone:</span
            >
            <span class="text-gray-800">{{
              detailsTarget.dealer_detail.alt_phone
            }}</span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700"
              >Official Phone:</span
            >
            <span class="text-gray-800">{{
              detailsTarget.dealer_detail.official_phone
            }}</span>
          </div>
          <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Website:</span>
            <span class="text-gray-800">{{
              detailsTarget.dealer_detail.website || "N/A"
            }}</span>
          </div>

          <div class="flex items-center">
            <a class="w-32 font-semibold text-gray-700"
              >GST Document:{{ apiBase }} /{{
                detailsTarget.dealer_detail.gst_doc
              }}
            </a>
          </div>
        </div>

        <template #footer>
          <button
            class="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            @click="closeDetailsModal"
          >
            Close
          </button>
        </template>
      </ReusableModal>
    </div>
  </AdminLayout>
</template>

<script>
import AdminLayout from "@/layout/AdminLayout.vue";
import { useFetchData } from "@/composables/useFetchData";
import Pagination from "@/components/Pagination.vue";
import ExportButtons from "@/components/admin/ExportButtons.vue";
import { EyeIcon, PencilSquareIcon } from "@heroicons/vue/24/outline";
import ReusableModal from "@/components/ReusableModal.vue";

export default {
  name: "MemberList",
  components: {
    AdminLayout,
    Pagination,
    ExportButtons,
    ReusableModal,
    EyeIcon,
    PencilSquareIcon,
  },
  data() {
    return {
      members: [],
      filters: {
        search: "",
        from: "",
        to: "",
        role: "",
        status: "",
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
      },
      showStatusModal: false,
      statusTarget: {},
      password: "",
      statusError: "",
      showDetailsModal: false,
      detailsTarget: {},
      statusChangeMessage: "",
      statusChangeSuccess: false,
    };
  },
  created() {
    this.fetchMembers(1);
  },
  methods: {
    async fetchMembers(page = 1) {
      this.isLoading = true;
      let params = [];
      if (this.filters.search)
        params.push(`search=${encodeURIComponent(this.filters.search)}`);
      if (this.filters.from) params.push(`from=${this.filters.from}`);
      if (this.filters.to) params.push(`to=${this.filters.to}`);
      if (this.filters.role) params.push(`role=${this.filters.role}`);
      if (this.filters.status) params.push(`status=${this.filters.status}`);
      params.push(`page=${page}`);
      params.push(`per_page=${this.pagination.per_page}`);
      const query = params.length ? `?${params.join("&")}` : "";
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/admin/members${query}`
      );
      await fetchData({ method: "POST" });
      if (data.value && data.value.status && data.value.data) {
        this.members = data.value.data.data;
        this.pagination = {
          current_page: data.value.data.current_page,
          last_page: data.value.data.last_page,
          per_page: data.value.data.per_page,
          total: data.value.data.total,
        };
      } else {
        this.members = [];
        this.pagination = {
          current_page: 1,
          last_page: 1,
          per_page: 10,
          total: 0,
        };
      }
      this.isLoading = false;
    },
    goToPage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.fetchMembers(page);
      }
    },
    resetFilters() {
      this.filters = {
        search: "",
        from: "",
        to: "",
        role: "",
        status: "",
      };
      this.fetchMembers(1);
    },
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    },
    openStatusModal(member) {
      this.statusTarget = { ...member };
      this.password = "";
      this.statusError = "";
      this.showStatusModal = true;
    },
    closeStatusModal() {
      this.showStatusModal = false;
      this.statusTarget = {};
      this.password = "";
      this.statusError = "";
    },
    async confirmStatusChange() {
      if (!this.password) {
        this.statusError = "Password is required!";
        return;
      }
      const { fetchData, data } = useFetchData(
        `${this.$apiBase}/admin/members/${this.statusTarget.id}/status`
      );
      await fetchData({
        method: "PUT",
        body: {
          status: this.statusTarget.status,
          password: this.password,
        },
      });

      // Use 'status' instead of 'success'
      if (data.value && data.value.status) {
        this.closeStatusModal();
        this.statusChangeSuccess = true;
        this.statusChangeMessage =
          data.value.message || "Status updated successfully!";
        await this.fetchMembers(this.pagination.current_page);
      } else {
        this.statusError =
          (data.value && data.value.message) || "Status change failed!";
        this.statusChangeSuccess = false;
        this.statusChangeMessage = this.statusError;
      }
      setTimeout(() => {
        this.statusChangeMessage = "";
      }, 2000);
    },
    openDetailsModal(member) {
      this.detailsTarget = { ...member };
      this.showDetailsModal = true;
    },
    closeDetailsModal() {
      this.showDetailsModal = false;
      this.detailsTarget = {};
    },
  },

  computed: {
    apiBase() {
      return this.$apiBase;
    },
    exportColumns() {
      return [
        { label: "#", key: "index" },
        { label: "Name", key: "name" },
        { label: "Phone", key: "phone" },
        { label: "Email", key: "email" },
        { label: "Role", key: "role" },
        { label: "Registered", key: "registered" },
        { label: "Status", key: "status" },
      ];
    },

    exportData() {
      return this.members.map((m, i) => ({
        index:
          (this.pagination.current_page - 1) * this.pagination.per_page + i + 1,
        name: m.name,
        phone: m.phone,
        email: m.email,
        role: m.role,
        registered: this.formatDate(m.created_at),
        status: m.status,
      }));
    },
  },
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
