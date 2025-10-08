<template>
  <DealerLayout>
    <div class="mx-auto bg-white rounded-xl shadow p-6">
      <div class="flex">
        <h2 class="text-2xl font-bold mb-4 text-gray-700">Member List</h2>
        <CustomTooltip variant="outline" position="top" class="ml-auto">
          <button
            class="mb-2 px-4 py-3 rounded-md font-bold bg-blue-600 text-white text-xs hover:bg-blue-700"
            @click="openRegistrationModal()"
          >
            Add Operator
          </button>
          <template #tooltip>
            <p>Add Fitment Operator</p>
          </template>
        </CustomTooltip>
      </div>

      <!-- Filters -->
      <div
        class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm"
        style="box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1)"
      >
        <div class="flex flex-col">
          <label for="search" class="text-sm font-medium mb-1 text-gray-700">
            Search
          </label>
          <input
            id="search"
            v-model="filters.search"
            type="text"
            placeholder="Search by member id, name or phone"
            class="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div class="flex flex-col">
          <label for="from-date" class="text-sm font-medium mb-1 text-gray-700">
            From Date
          </label>
          <input
            id="from-date"
            v-model="filters.from"
            type="date"
            class="border border-gray-300 rounded-md px-4 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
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
            class="border border-gray-300 rounded-md px-4 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div class="flex flex-col">
          <label for="status" class="text-sm font-medium mb-1 text-gray-700">
            Operator Status
          </label>
          <select
            id="status"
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
        </div>

        <button
          class="px-5 py-2 mt-5 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          @click="fetchMembers(1)"
        >
          Search
        </button>

        <button
          class="px-5 mt-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
          @click="resetFilters"
        >
          Reset
        </button>

        <ExportButtons
          :data="exportData"
          :columns="exportColumns"
          fileName="members"
          class="mt-5"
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
      <div class="overflow-x-auto rounded-xl">
        <table class="min-w-full table-auto border">
          <thead class="bg-blue-50">
            <tr>
              <th class="px-4 py-2 border text-center">ID</th>
              <th class="px-4 py-2 border text-center">Name</th>
              <th class="px-4 py-2 border text-center">Phone</th>
              <th class="px-4 py-2 border text-center">Email</th>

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

      <ReusableModal
        :show="showRegistrationModal"
        size="xl"
        title=""
        @close="closeRegistrationModal"
      >
        <div class="max-w-3xl mx-auto p-0 rounded-2xl">
          <h1 class="text-3xl font-bold text-gray-700 tracking-wide">
            Fitment Operator Registration
          </h1>
          <!-- General Error Display -->
          <div
            v-if="errors.general"
            class="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded relative mb-4 mt-6"
          >
            <ul>
              <li v-for="(err, idx) in errors.general" :key="idx">{{ err }}</li>
            </ul>
          </div>

          <!-- Registration Form -->
          <form
            @submit.prevent="handleSubmit"
            class="space-y-6 px-2 sm:px-8 pb-8 pt-4"
            autocomplete="off"
          >
            <!-- Name Field -->
            <div>
              <label
                for="name"
                class="block text-sm font-semibold text-blue-900"
                >Full Name</label
              >
              <input
                type="text"
                id="name"
                v-model="form.name"
                placeholder="Enter your full name"
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                :class="{ 'border-red-500': errors.name }"
                :aria-invalid="!!errors.name"
                :aria-describedby="errors.name ? 'name-error' : null"
              />
              <div
                v-if="errors.name && errors.name[0]"
                id="name-error"
                class="text-red-500 text-sm mt-1"
              >
                {{ errors.name[0] }}
              </div>
            </div>

            <!-- Email Field -->
            <div>
              <label
                for="email"
                class="block text-sm font-semibold text-blue-900"
                >Email</label
              >
              <input
                type="email"
                id="email"
                v-model="form.email"
                placeholder="Enter your email"
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                :class="{ 'border-red-500': errors.email }"
                :aria-invalid="!!errors.email"
                :aria-describedby="errors.email ? 'email-error' : null"
              />
              <div
                v-if="errors.email && errors.email[0]"
                id="email-error"
                class="text-red-500 text-sm mt-1"
              >
                {{ errors.email[0] }}
              </div>
            </div>

            <!-- Phone Field -->
            <div>
              <label
                for="phone"
                class="block text-sm font-semibold text-blue-900"
                >Phone</label
              >
              <input
                type="tel"
                id="phone"
                v-model="form.phone"
                placeholder="Enter your phone number"
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                :class="{ 'border-red-500': errors.phone }"
                :aria-invalid="!!errors.phone"
                :aria-describedby="errors.phone ? 'phone-error' : null"
              />
              <div
                v-if="errors.phone && errors.phone[0]"
                id="phone-error"
                class="text-red-500 text-sm mt-1"
              >
                {{ errors.phone[0] }}
              </div>
            </div>

            <!-- Password Field -->
            <div>
              <label
                for="password"
                class="block text-sm font-semibold text-blue-900"
                >Password</label
              >
              <input
                type="password"
                id="password"
                v-model="form.password"
                placeholder="Enter your password"
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                :class="{ 'border-red-500': errors.password }"
                :aria-invalid="!!errors.password"
                :aria-describedby="errors.password ? 'password-error' : null"
              />
              <div
                v-if="errors.password && errors.password[0]"
                id="password-error"
                class="text-red-500 text-sm mt-1"
              >
                {{ errors.password[0] }}
              </div>
            </div>

            <!-- Confirm Password Field -->
            <div>
              <label
                for="password_confirmation"
                class="block text-sm font-semibold text-blue-900"
                >Confirm Password</label
              >
              <input
                type="password"
                id="password_confirmation"
                v-model="form.password_confirmation"
                placeholder="Confirm your password"
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                :class="{ 'border-red-500': errors.password_confirmation }"
                :aria-invalid="!!errors.password_confirmation"
                :aria-describedby="
                  errors.password_confirmation
                    ? 'password-confirmation-error'
                    : null
                "
              />
              <div
                v-if="
                  errors.password_confirmation &&
                  errors.password_confirmation[0]
                "
                id="password-confirmation-error"
                class="text-red-500 text-sm mt-1"
              >
                {{ errors.password_confirmation[0] }}
              </div>
            </div>

            <!-- Submit Button -->
            <div class="pt-2">
              <button
                type="submit"
                class="w-full bg-blue-700 text-white py-2 px-4 rounded-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center text-lg font-semibold tracking-wide shadow"
                :disabled="isSubmitting"
              >
                <span v-if="isSubmitting">
                  <svg
                    class="animate-spin h-5 w-5 mr-2 text-white inline"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      class="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      stroke-width="4"
                    ></circle>
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                  Registering...
                </span>
                <span v-else>Register Member</span>
              </button>
            </div>
          </form>

          <!-- Success Message -->
          <div
            v-if="registrationSuccess"
            class="mt-6 text-green-600 text-lg font-semibold flex items-center justify-center"
          >
            <svg
              class="w-6 h-6 mr-2 text-green-600"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            Registration successful!
            <button
              @click="resetForm"
              class="ml-3 text-blue-600 underline font-normal"
            >
              Register another dealer
            </button>
          </div>
        </div>
      </ReusableModal>
    </div>
  </DealerLayout>
</template>

<script>
import DealerLayout from "@/layout/DealerLayout.vue";
import { useFetchData } from "@/composables/useFetchData";
import Pagination from "@/components/Pagination.vue";
import ExportButtons from "@/components/admin/ExportButtons.vue";
import { EyeIcon, PencilSquareIcon } from "@heroicons/vue/24/outline";
import ReusableModal from "@/components/ReusableModal.vue";
import CustomTooltip from "@/components/CustomTooltip.vue";

export default {
  name: "MemberList",
  components: {
    DealerLayout,
    Pagination,
    ExportButtons,
    ReusableModal,
    EyeIcon,
    PencilSquareIcon,
    CustomTooltip,
  },
  data() {
    return {
      form: {
        name: "",
        email: "",
        phone: "",
        password: "",
        password_confirmation: "",
      },
      errors: {},
      authorized: false,
      isSubmitting: false,
      registrationSuccess: false,

      members: [],
      filters: {
        search: "",
        from: "",
        to: "",

        status: "",
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
      },
      showStatusModal: false,
      showRegistrationModal: false,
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

      if (this.filters.status) params.push(`status=${this.filters.status}`);
      params.push(`page=${page}`);
      params.push(`per_page=${this.pagination.per_page}`);
      const query = params.length ? `?${params.join("&")}` : "";
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/dealer/fitment-operators${query}`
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

    openRegistrationModal(member) {
      this.statusTarget = { ...member };
      this.password = "";
      this.statusError = "";
      this.showRegistrationModal = true;
    },
    closeRegistrationModal() {
      this.showRegistrationModal = false;
      this.statusTarget = {};
      this.password = "";
      this.statusError = "";
    },

    openDetailsModal(member) {
      this.detailsTarget = { ...member };
      this.showDetailsModal = true;
    },
    closeDetailsModal() {
      this.showDetailsModal = false;
      this.detailsTarget = {};
    },
    async handleSubmit() {
      this.isSubmitting = true;
      this.clearErrors();

      const { data, isLoading, fetchData } = useFetchData(
        `${this.$apiBase}/dealer/fitment-operator-registration`
      );

      await fetchData({
        method: "POST",
        body: this.form,
      });

      this.isSubmitting = isLoading.value;
      if (data.value && data.value.status === true) {
        this.registrationSuccess = true;
        this.resetForm();
        this.$toast.success(`Registraion Successful`);
        this.showRegistrationModal = false;
        this.fetchMembers(this.pagination.current_page || 1);
      } else if (
        data.value &&
        data.value.error &&
        typeof data.value.error === "object"
      ) {
        this.errors = data.value.error;
      } else if (data.value && data.value.error) {
        this.errors = { general: [data.value.error] };
      }
    },

    resetForm() {
      this.form = {
        name: "",
        email: "",
        phone: "",
        password: "",
        password_confirmation: "",
      };
      this.clearErrors();
    },
    clearErrors() {
      this.errors = {};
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
