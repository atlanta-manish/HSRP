<template>
  <AccountLayout>
    <Card class="shadow-md">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-2xl font-bold mb-6">Refunds</h1>

        <div v-if="isLoading" class="text-center py-8">
          <p>Loading refunds...</p>
        </div>

        <div
          v-else-if="error"
          class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4"
        >
          {{ error }}
        </div>

        <div v-else>
          <div class="overflow-x-auto bg-white rounded-lg shadow">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-blue-100">
                <tr>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Method
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Order ID
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Transaction ID
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Total
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Status
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="payment in payments" :key="payment.id">
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {{ payment.method }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {{ payment.order_id }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ payment.transaction_id }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ₹{{ payment.total }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      :class="{
                        'px-2 inline-flex text-xs leading-5 font-semibold rounded-full': true,
                        'bg-yellow-100 text-yellow-800':
                          payment.status === 'paid',
                        'bg-green-100 text-green-800':
                          payment.status === 'refunded',
                        'bg-red-100 text-red-800': payment.status === 'failed',
                        'bg-blue-100 text-blue-800':
                          payment.status === 'created',
                      }"
                    >
                      {{ payment.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      @click="initiateRefund(payment)"
                      :disabled="isRefunding"
                      class="text-indigo-600 hover:text-indigo-900 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {{ isRefunding ? "Processing..." : "Refund" }}
                    </button>
                  </td>
                </tr>
                <tr v-if="payments.length === 0">
                  <td
                    colspan="6"
                    class="px-6 py-4 text-center text-sm text-gray-500"
                  >
                    No refunds available
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Card>
  </AccountLayout>
</template>
<script>
import { useFetchData } from "@/composables/useFetchData";
import AccountLayout from "@/layout/AccountLayout.vue";
import Card from "@/components/Card.vue";

export default {
  name: "Refunds",
  components: {
    AccountLayout,
    Card,
  },
  data() {
    return {
      payments: [],
      isLoading: true,
      isRefunding: false,
      error: null,
    };
  },
  methods: {
    async loadPayments() {
      try {
        this.isLoading = true;
        const { data, fetchData } = useFetchData(
          `${this.$apiBase}/account/get-cancel-payments`
        );
        await fetchData();

        if (data.value && data.value.data) {
          this.payments = data.value.data;
        }
      } catch (err) {
        console.error("Failed to load payments:", err);
        this.error = "Failed to load payments. Please try again later.";
      } finally {
        this.isLoading = false;
      }
    },
    async initiateRefund(payment) {
      if (
        !confirm(
          `Are you sure you want to refund ₹${payment.total} for order #${payment.order_id}?`
        )
      ) {
        return;
      }

      this.isRefunding = true;
      payment.status = "refunding";

      try {
        const response = await fetch(
          `${this.$apiBase}/account/process-refund`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify({
              payment_id: payment.transaction_id,
              amount: payment.total * 100, // Razorpay needs amount in paise
              notes: {
                reason: "Refund requested by customer",
                order_id: payment.order_id,
              },
            }),
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to process refund");
        }

        payment.status = "refunded";

        this.$toast.success("Refund processed successfully!", {
          position: "top-right",
        });
      } catch (err) {
        console.error("Refund error:", err);
        payment.status = "paid"; // revert if failed

        this.$toast.error(err.message || "Failed to process refund", {
          position: "top-right",
        });
      } finally {
        this.isRefunding = false;
      }
    },
  },
  mounted() {
    this.loadPayments();
  },
};
</script>
