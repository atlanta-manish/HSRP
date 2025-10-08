<template>
  <DealerLayout>
    <GlobalLoader v-if="showLoader" />
    <DealerQrcode
      v-if="showQrcode"
      @closeQr="handleQrClose"
      :paymentMethod="paymentMethod"
      class="border border-gray-100 shadow-lg rounded-lg"
    />
    <DealerRazorpay
      v-if="showRazorpay"
      @close="handleRazorpay"
      @showloader="showloader"
      @closeloader="closeloader"
      :recharge_amount="recharge_amount"
    />
    <div
      class="max-w-3xl mx-auto mt-14 p-8 bg-white rounded-lg border border-gray-200 shadow-lg"
    >
      <!-- Header -->
      <div
        class="flex flex-col sm:flex-row items-center justify-between mb-8 gap-6"
      >
        <div>
          <h2
            class="text-3xl font-bold text-gray-700 mb-1 tracking-tight flex items-center gap-2"
          >
            Dealer Wallet
          </h2>
          <div class="text-gray-500 text-sm">
            Manage your balance & view transaction history
          </div>
        </div>
        <div class="flex flex-col items-end gap-2">
          <span class="text-base text-gray-700">Available Balance</span>
          <div
            class="text-4xl font-extrabold tracking-tight flex items-center gap-1"
            :class="balance < 0 ? 'text-red-600' : 'text-green-600'"
          >
            ₹<span class="tabular-nums">{{ balance }}</span>
          </div>
        </div>
      </div>
      <!-- Actions -->
      <div
        class="flex flex-col md:flex-row items-center justify-between mb-8 gap-4"
      >
        <div class="flex gap-3">
          <button
            :id="paymentMethod"
            @click="handleRecharge($event)"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
          >
            <PlusIcon class="h-5 w-5" />
            Recharge Wallet
          </button>
        </div>
      </div>
      <!-- Tabs -->
      <div class="mb-6 flex border-b border-gray-200">
        <button
          class="py-2 px-4 -mb-px border-b-2 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          :class="
            tab === 'transactions'
              ? 'border-blue-600 text-blue-700 font-semibold'
              : 'border-transparent text-gray-500 hover:text-blue-700'
          "
          @click="tab = 'transactions'"
        >
          Transactions
        </button>
      </div>
      <!-- Transactions -->
      <div v-if="tab === 'transactions'">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-lg font-semibold text-gray-800">
            Recent Transactions
          </h3>
        </div>
        <ul
          class="divide-y divide-gray-300 bg-gray-50 rounded-lg overflow-hidden shadow-md border border-gray-200"
        >
          <li
            v-for="tx in transactions"
            :key="tx.id"
            class="py-4 px-4 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:bg-blue-50 transition group"
          >
            <div>
              <div
                class="flex items-center gap-2 text-base font-medium text-gray-800"
              >
                <span
                  class="inline-block px-2 py-0.5 rounded-full text-xs font-semibold"
                  :class="
                    tx.amount > 0
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  "
                >
                  {{ tx.amount > 0 ? "Credit" : "Debit" }}
                </span>
                <span class="text-gray-600">{{ tx.method }}</span>
              </div>
              <div class="text-xs text-gray-500 mt-0.5">
                Transaction ID:
                <span class="font-mono">{{ tx.transaction_id }}</span>
              </div>
              <div class="text-xs text-gray-400 mt-0.5">
                {{ tx.created_at }}
              </div>
            </div>
            <span
              class="mt-2 sm:mt-0 sm:ml-6 text-xl font-bold tabular-nums"
              :class="
                tx.amount > 0
                  ? tx.status !== 'pending'
                    ? 'text-green-600'
                    : 'text-yellow-500'
                  : 'text-red-500'
              "
            >
              {{ tx.amount > 0 ? "+" : "" }}₹{{ tx.amount }}
            </span>
          </li>
          <li
            v-if="!transactions || transactions.length === 0"
            class="py-8 px-4 text-center text-gray-400 text-base"
          >
            No transactions found.
          </li>
        </ul>
      </div>
    </div>
  </DealerLayout>
</template>

<script setup>
import { ref, computed, onMounted, getCurrentInstance } from "vue";
import axios from "axios";
import DealerLayout from "@/layout/DealerLayout.vue";
import DealerQrcode from "./DealerQrcode.vue";
import { ClockIcon, PlusIcon } from "@heroicons/vue/24/outline";
import DealerRazorpay from "./DealerRazorpay.vue";
import GlobalLoader from "@/components/GlobalLoader.vue";
import { useFetchData } from "@/composables/useFetchData";

const { appContext } = getCurrentInstance();
const apiBase = appContext.config.globalProperties.$apiBase;

const balance = ref("  . . .");
const showQrcode = ref(false);
const showLoader = ref(false);
const showRazorpay = ref(false);
const tab = ref("transactions");
const paymentMethod = ref("all");
const recharge_amount = ref("");

const earnings = ref({
  today: 1200,
  week: 7000,
  month: 25000,
  year: 180000,
  custom: 0,
  last7Days: [1200, 900, 1100, 1500, 800, 1300, 1200],
});

const transactions = ref([]);

function showloader() {
  showLoader.value = true;
  setTimeout(() => {
    showLoader.value = false;
  }, 2000);
}

function handleRecharge(event) {
  if (event.currentTarget.id === "all") {
    showRazorpay.value = true;
  } else {
    showQrcode.value = true;
  }
}

function handleQrClose() {
  showQrcode.value = false;
  fetchMethods();
}
function handleRazorpay() {
  showRazorpay.value = false;
  fetchMethods();
}

async function fetchMethods() {
  const settingsFetcher = useFetchData(`${apiBase}/get-settings`);
  const walletFetcher = useFetchData(`${apiBase}/get-wallet`);
  const transactionsFetcher = useFetchData(`${apiBase}/get-transcations`);

  try {
    await Promise.all([
      settingsFetcher.fetchData({ method: "POST" }),
      walletFetcher.fetchData({ method: "POST" }),
      transactionsFetcher.fetchData({ method: "POST" }),
    ]);

    showLoader.value = false;

    const settings = settingsFetcher.data.value.data;
    const wallet = walletFetcher.data.value.data[0];
    const transactionData = transactionsFetcher.data.value.data;

    balance.value = wallet.balance;
    transactions.value = transactionData;

    paymentMethod.value = settings.payment_mode;
    recharge_amount.value = settings.recharge_amount;
  } catch (error) {
    showLoader.value = false;
    console.log(error);
  }
}

onMounted(() => {
  showLoader.value = true;
  fetchMethods();
});
</script>
