<template>
  <AccountLayout>
    <div class="overflow-x-auto max-w-7xl mx-auto bg-white p-8 rounded-xl">
      <h2 class="text-2xl font-bold mb-6 text-gray-700">Pending Payments</h2>
      <div
        class="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
      >
        <table class="min-w-full table-auto">
          <thead class="bg-gradient-to-r from-blue-100 to-blue-200">
            <tr>
              <th
                class="px-6 py-4 text-xs font-bold text-gray-600 tracking-wider text-center w-16"
              >
                #
              </th>
              <th
                class="px-6 py-4 text-xs font-bold text-gray-600 tracking-wider text-left"
              >
                User
              </th>
              <th
                class="px-6 py-4 text-xs font-bold text-gray-600 tracking-wider text-left"
              >
                Amount
              </th>
              <th
                class="px-6 py-4 text-xs font-bold text-gray-600 tracking-wider text-left"
              >
                Date
              </th>
              <th
                class="px-6 py-4 text-xs font-bold text-gray-600 tracking-wider text-left"
              >
                Proof
              </th>
              <th
                class="px-6 py-4 text-xs font-bold text-gray-600 tracking-wider text-left"
              >
                Tally ID
              </th>
              <th
                class="px-6 py-4 text-xs font-bold text-gray-600 tracking-wider text-left"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr
              v-for="(payment, idx) in payments"
              :key="payment.id"
              :class="[
                idx % 2 === 0 ? 'bg-white' : 'bg-gray-50',
                'group transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:bg-blue-50',
              ]"
            >
              <td
                class="px-6 py-4 text-sm text-gray-500 text-center font-medium"
              >
                {{ idx + 1 }}
              </td>
              <td class="px-6 py-4">
                <div class="text-sm font-medium text-gray-900">
                  {{ payment.name }}
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm font-semibold text-gray-900">
                  ₹{{ Number(payment.amount).toFixed(2) }}
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm text-gray-600">
                  {{ $formatTicketDate(payment.created_at) }}
                </div>
              </td>
              <td class="px-6 py-4">
                <a
                  :href="`${payment.proof_url}`"
                  target="_blank"
                  class="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors duration-200 hover:underline"
                >
                  View Proof
                  <ArrowTopRightOnSquareIcon class="w-3 h-3 ml-1" />
                </a>
              </td>
              <td>
                <input
                  type="text"
                  v-model="payment.tally_id"
                  class="w-48 px-4 py-2 border rounded-lg"
                />
              </td>
              <td class="px-6 py-4">
                <button
                  @click="showApproveConfirmation(payment)"
                  class="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 text-sm font-medium rounded-lg hover:bg-green-200 hover:text-green-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transform hover:scale-105"
                >
                  <CheckIcon class="w-4 h-4 mr-1" />
                  Approve
                </button>
              </td>
            </tr>

            <tr v-if="payments.length === 0">
              <td colspan="7" class="text-center text-gray-400 py-12">
                <div class="flex flex-col items-center justify-center">
                  <DocumentTextIcon class="w-12 h-12 text-gray-300 mb-4" />
                  <p class="text-lg font-medium text-gray-400">
                    No records found
                  </p>
                  <p class="text-sm text-gray-300 mt-1">
                    Payment records will appear here once available
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <Pagination
          v-if="pagination.last_page > 1"
          :currentPage="pagination.current_page"
          :lastPage="pagination.last_page"
          @change-page="changePage"
          class="my-4"
        />
      </div>
    </div>

    <!-- Confirmation Modal -->
    <div
      v-if="showConfirmModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg p-6 w-full max-w-sm">
        <h3 class="text-lg font-semibold mb-4">Confirm Approval</h3>
        <p class="mb-6">Are you sure you want to approve this payment?</p>
        <div class="flex justify-end space-x-3">
          <button
            @click="cancelApprove"
            class="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            @click="confirmApprove"
            class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Approve
          </button>
        </div>
      </div>
    </div>
  </AccountLayout>
</template>

<script>
import { useFetchData } from "@/composables/useFetchData";
import Card from "@/components/Card.vue";
import {
  ArrowTopRightOnSquareIcon,
  CheckIcon,
  DocumentTextIcon,
} from "@heroicons/vue/24/outline";
import AccountLayout from "@/layout/AccountLayout.vue";
import Pagination from "@/components/Pagination.vue";

export default {
  name: "AccountPayment",
  components: {
    AccountLayout,
    Card,
    ArrowTopRightOnSquareIcon,
    CheckIcon,
    DocumentTextIcon,
    Pagination,
  },
  data() {
    return {
      payments: [],
      showConfirmModal: false,
      selectedPaymentTallyId: null,
      selectedPaymentId: null,
      pagination: {
        current_page: 1,
        last_page: 10,
        per_page: 10,
        total: 0,
      },
    };
  },
  methods: {
    async fetchPendingPayments(page = 1) {
      this.isLoading = true;
      let params = [];
      params.push(`page=${page}`);
      params.push(`per_page=${this.pagination.per_page}`);
      const query = params.length ? `?${params.join("&")}` : "";
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/pending-payments${query}`
      );
      await fetchData();

      console.log("paymentData========", data.value.data);

      if (data?.value?.status) {
        this.payments = data?.value?.data?.data || [];
        this.pagination = {
          current_page: data?.value?.data?.current_page || 1,
          last_page: data?.value?.data?.last_page || 1,
          per_page: data?.value?.data?.per_page || 10,
          total: data?.value?.data?.total || 0,
        };
      } else {
        this.$toast.error("Failed to fetch payments");
        this.payments = [];
      }
      this.isLoading = false;
    },

    changePage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.fetchPendingPayments(page);
      }
    },
    showApproveConfirmation(payment) {
      this.selectedPaymentId = payment.id;
      this.selectedPaymentTallyId = payment.tally_id;
      this.showConfirmModal = true;
    },
    async confirmApprove() {
      if (!this.selectedPaymentTallyId) {
        this.$toast.error("Please enter a Tally ID");
        return;
      }
      if (this.selectedPaymentTallyId.length < 4) {
        this.$toast.error("Tally ID must be at least 4 characters long");
        return;
      }
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/approve-payment/`
      );
      await fetchData({
        body: {
          id: this.selectedPaymentId,
          tally_id: this.selectedPaymentTallyId,
        },
      });

      if (data?.value?.status) {
        this.$toast.success("Payment approved successfully");
        this.fetchPendingPayments();
      } else {
        this.$toast.error("Failed to approve payment");
      }
      this.showConfirmModal = false;
      this.selectedPaymentId = null;
      this.selectedPaymentTallyId = null;
    },
    cancelApprove() {
      this.showConfirmModal = false;
      this.selectedPaymentId = null;
      this.selectedPaymentTallyId = null;
    },
  },
  mounted() {
    this.fetchPendingPayments(1);
  },
};
</script>
