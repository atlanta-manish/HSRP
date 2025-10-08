<template>
  <div class="max-h-[90vh] overflow-y-auto">
    <div class="flex justify-end space-x-3 my-3">
      <button
        class="px-4 py-2 mr-2 rounded-lg bg-gray-50 text-gray-700 font-semibold hover:bg-gray-300 transition flex items-center"
        @click="closeDetailsModal"
      >
        <XMarkIcon
          class="h-6 w-6 font-extrabold text-red-400 hover:text-red-600"
        />
      </button>
    </div>
    <div
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      <!-- Customer Information -->
      <section class="bg-blue-50 p-3 rounded-lg shadow-sm">
        <h3 class="text-blue-700 font-bold text-base mb-3 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          Customer Information
        </h3>
        <div class="space-y-1 text-sm">
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Owner Name:</span>
            <span class="w-2/3 truncate">{{ order.name || "-" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Phone:</span>
            <span class="w-2/3 truncate">{{ order.phone || "-" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Email:</span>
            <span class="w-2/3 truncate">{{ order.email || "-" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Address:</span>
            <span class="w-2/3 truncate">{{ order.address || "-" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Pincode:</span>
            <span class="w-2/3">{{ order.pincode || "-" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">City:</span>
            <span class="w-2/3">{{ order.city || "-" }}</span>
          </div>
          <div class="flex">
            <span class="font-semibold w-1/3">State:</span>
            <span class="w-2/3">{{ order.state || "-" }}</span>
          </div>
        </div>
      </section>

      <!-- Vehicle Details -->
      <section class="bg-green-50 p-3 rounded-lg shadow-sm">
        <h3 class="text-green-700 font-bold text-base mb-3 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Vehicle Details
        </h3>
        <div class="space-y-1 text-sm">
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Reg. No:</span>
            <span class="w-2/3 truncate">{{
              order.registration_number || "-"
            }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Chassis No:</span>
            <span class="w-2/3 truncate">{{
              order.chassis_number || "-"
            }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Engine No:</span>
            <span class="w-2/3 truncate">{{ order.engine_number || "-" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Vehicle Type:</span>
            <span class="w-2/3 truncate">{{ order.vehicle_type || "-" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Category:</span>
            <span class="w-2/3 truncate">{{
              $capitalize(order.vehicle_category || "-")
            }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Model:</span>
            <span class="w-2/3 truncate">{{ order.vehicle_model || "-" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Manufacturer:</span>
            <span class="w-2/3 truncate ml-3">{{
              $capitalize(order.manufacturer || "-")
            }}</span>
          </div>
          <div class="flex">
            <span class="font-semibold w-1/3">Fuel Type:</span>
            <span class="w-2/3 truncate">{{ order.fuel_type || "-" }}</span>
          </div>
        </div>
      </section>

      <!-- HSRP Details -->
      <section class="bg-amber-50 p-3 rounded-lg shadow-sm">
        <h3 class="text-amber-700 font-bold text-base mb-3 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          HSRP Details
        </h3>
        <div class="space-y-1 text-sm">
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">HSRP Type:</span>
            <span class="w-2/3 truncate">{{
              order.plate_type == "color_sticker" ? "Color Sticker" : "Plate"
            }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Issue Type:</span>
            <span class="w-2/3 truncate">{{ order.issue_type || "-" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Delivery Mode:</span>
            <span class="w-2/3 truncate">{{
              $capitalize(order.delivery_mode || "-")
            }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Delivery Charge:</span>
            <span class="w-2/3">₹{{ order.delivery_charge || "0" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Base Charge:</span>
            <span class="w-2/3">₹{{ order.base_charge || "0" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">GST:</span>
            <span class="w-2/3">₹{{ order.gst || "0" }}</span>
          </div>
          <div class="flex">
            <span class="font-semibold w-1/3">Total Charge:</span>
            <span class="w-2/3 font-medium font-bold text-green-500"
              >₹{{ order.total_charge || "0" }}</span
            >
          </div>
        </div>
      </section>

      <!-- Appointment Details -->
      <section class="bg-purple-50 p-3 rounded-lg shadow-sm">
        <h3 class="text-purple-700 font-bold text-base mb-3 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          Appointment Details
        </h3>
        <div class="space-y-1 text-sm">
          <div class="flex">
            <span class="font-semibold w-1/3">Order ID:</span>
            <span class="w-2/3 text-red-500 font-bold">{{
              order.fitment_order_id || "-"
            }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Status:</span>
            <span class="w-2/3">
              <span>{{ order.order_status || "-" }}</span>
            </span>
          </div>

          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Appointment:</span>
            <span class="w-2/3 ml-2">
              {{
                order.appointment_created_at
                  ? $formatTicketDate(order.appointment_created_at)
                  : ""
              }}
            </span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Fitment Date:</span>
            <span class="w-2/3">{{ $formatDate(order.fitment_date) }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Fitment Slot:</span>
            <span class="w-2/3">{{ order.slot_time || "-" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Center ID:</span>
            <span class="w-2/3">{{ order.fitment_center_id || "-" }}</span>
          </div>
          <div class="grid grid-cols-2 gap-4 border-b bg-gray-200 rounded p-4">
            <div>
              <span class="font-semibold block text-gray-700"
                >Dealer Name:</span
              >
              <span class="text-blue-900"
                >{{ order.dealer_name || "-" }}
                <span v-if="order.user_code"
                  >({{ order.user_code }})</span
                ></span
              >
            </div>
            <div>
              <span class="font-semibold block text-gray-700">Phone:</span>
              <span class="text-blue-900">{{ order.dealer_phone || "-" }}</span>
            </div>
            <div>
              <span class="font-semibold block text-gray-700">Email:</span>
              <span class="text-blue-900">{{ order.dealer_email || "-" }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Payment Information -->
      <section class="bg-indigo-50 p-3 rounded-lg shadow-sm">
        <h3 class="text-indigo-700 font-bold text-base mb-3 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z"
            />
          </svg>
          Payment Information
        </h3>
        <div class="space-y-1 text-sm">
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Method:</span>
            <span class="w-2/3 truncate">{{
              $capitalize(order.payment_method || "-")
            }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Transaction ID:</span>
            <span class="w-2/3 truncate">{{
              order.transaction_id || "-"
            }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Order ID:</span>
            <span class="w-2/3 truncate">{{
              order.payment_order_id || "-"
            }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Status:</span>
            <span class="w-2/3">
              <span
                :class="{
                  'px-2 py-1 rounded-full text-xs font-medium': true,
                  'bg-green-100 text-green-800':
                    order.payment_status === 'Paid',
                  'bg-yellow-100 text-yellow-800':
                    order.payment_status === 'Created',
                  'bg-red-100 text-red-800': order.payment_status === 'Failed',
                  'bg-gray-100 text-gray-800': ![
                    'Paid',
                    'Created',
                    'Failed',
                  ].includes(order.payment_status),
                }"
              >
                {{ $capitalize(order.payment_status || "-") }}
              </span>
            </span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Base Amount:</span>
            <span class="w-2/3">₹{{ order.base_amount || "0" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Delivery:</span>
            <span class="w-2/3">₹{{ order.delivery_charge || "0" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">GST:</span>
            <span class="w-2/3">₹{{ order.gst || "0" }}</span>
          </div>
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Total:</span>
            <span class="w-2/3 font-medium"
              >₹{{ order.payment_total || "0" }}</span
            >
          </div>
          <div class="flex">
            <span class="font-semibold w-1/3">Payment Date:</span>
            <span class="w-2/3">{{
              $formatDate(order.payment_created_at)
            }}</span>
          </div>
        </div>
      </section>

      <!-- Order Status -->
      <section class="bg-rose-50 p-3 rounded-lg shadow-sm">
        <h3 class="text-rose-700 font-bold text-base mb-3 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Order Status
        </h3>
        <div class="space-y-1 text-sm">
          <div class="flex border-b border-gray-200 pb-1">
            <span class="font-semibold w-1/3">Receipt:</span>
            <span class="w-2/3">
              <span
                :class="{
                  'px-2 py-1 rounded-full text-xs font-medium': true,
                  'bg-green-100 text-green-800':
                    order.order_status === 'Receipt Generated',
                  'bg-gray-100 text-gray-800':
                    order.order_status !== 'Receipt Generated',
                }"
              >
                {{
                  order.order_status === "Receipt Generated"
                    ? "Generated"
                    : "Not Generated"
                }}
              </span>
            </span>
          </div>
          <div class="flex">
            <span class="font-semibold w-1/3">Last Updated:</span>
            <span class="w-2/3">{{
              $formatDate(order.status_updated_at)
            }}</span>
          </div>
        </div>
      </section>

      <section class="bg-indigo-50 p-3 rounded-lg shadow-sm mt-4">
        <h3 class="text-indigo-700 font-bold text-base mb-3 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 10l4.553-4.553a.5.5 0 00-.707-.707L14 9.293 9.707 5 5 9.707a.5.5 0 00.707.707L10 6.707l4.293 4.293z"
            />
          </svg>
          Uploaded Proof Images
        </h3>
        <div class="space-y-3 text-sm">
          <div
            v-if="order.proof_images?.image_1"
            class="flex flex-col items-start space-y-2"
          >
            <span class="font-semibold text-gray-700">Image 1:</span>
            <a
              :href="order.proof_images.image_1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                :src="order.proof_images.image_1"
                class="w-32 h-32 object-cover rounded border border-gray-300 shadow-sm hover:scale-105 transition-transform duration-200 cursor-pointer"
              />
            </a>
          </div>
          <div v-else class="text-gray-500">Image 1: –</div>

          <div
            v-if="order.proof_images?.image_2"
            class="flex flex-col items-start space-y-2"
          >
            <span class="font-semibold text-gray-700">Image 2:</span>
            <a
              :href="order.proof_images.image_2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                :src="order.proof_images.image_2"
                class="w-32 h-32 object-cover rounded border border-gray-300 shadow-sm hover:scale-105 transition-transform duration-200 cursor-pointer"
              />
            </a>
          </div>
          <div v-else class="text-gray-500">Image 2: –</div>
        </div>
      </section>
    </div>

    <!-- <div>
        HSRP ORDER PROGRESS
        <OrderProgress />
      </div> -->
  </div>
</template>

<script>
import { XMarkIcon } from "@heroicons/vue/24/outline";

export default {
  name: "AdminOrderDetails",
  components: {
    XMarkIcon,
  },
  props: {
    order: {
      type: Object,
      default: () => ({}),
    },
  },
  emits: ["close"],
  methods: {
    closeDetailsModal() {
      this.$emit("close");
    },
  },
  mounted() {
    console.log(this.order.proof_images, "proof images");
  },
};
</script>
