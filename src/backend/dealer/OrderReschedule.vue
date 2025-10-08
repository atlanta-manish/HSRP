<template>
  <component :is="layoutComponent">
    <div class="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold text-gray-700">Reschedule Orders</h2>
        <button @click="$router.go(-1)"
          class="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors">
          Back to Orders
        </button>
      </div>

      <div v-if="selectedOrders.length === 0" class="text-center py-8 text-gray-500">
        No orders selected for rescheduling.
      </div>

      <div v-else>
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <div class="flex">
            <div class="flex-shrink-0">
              <InformationCircleIcon class="h-5 w-5 text-blue-500" />
            </div>
            <div class="ml-3">
              <p class="text-sm text-blue-700">
                You are rescheduling {{ selectedOrders.length }} order(s). Please select a new date and time for all
                selected orders.
              </p>
            </div>
          </div>
        </div>

        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">Select New Date & Time</label>
          <flat-pickr v-model="rescheduleForm.datetime" :config="flatpickrConfig"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Select date and time" />
        </div>

        <div class="bg-white shadow overflow-hidden sm:rounded-md">
          <ul class="divide-y divide-gray-200">
            <li v-for="(order, index) in selectedOrders" :key="order.id" class="px-4 py-4 sm:px-6">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div class="text-sm font-medium text-blue-600">Order #{{ order.order_id }}</div>
                  <div class="text-sm text-gray-500">
                    {{ order.vehicle_type }} • {{ order.vehicle_category }}
                  </div>
                  <div class="text-sm text-gray-500">
                    {{ order.name }} • {{ order.phone }}
                  </div>
                  <div class="text-sm text-gray-500">
                    Current: {{ order.fitment_date }} {{ order.slot_time }}
                  </div>
                </div>

                <!-- Flatpickr for each order -->
                <div class="w-full sm:w-64">
                  <flat-pickr v-model="order.datetime" :config="flatpickrConfig"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Select new date and time" />
                </div>
              
              </div>
            </li>
          </ul>

        </div>

        <div class="mt-6 flex justify-end space-x-3">
          <button @click="$router.go(-1)"
            class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Cancel
          </button>
          <button @click="submitReschedule"
            class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed">
            Confirm Reschedule
          </button>
        </div>
      </div>
    </div>
  </component>
</template>

<script>
import DealerLayout from '@/layout/DealerLayout.vue';
import OperatorLayout from '@/layout/OperatorLayout.vue';
import { InformationCircleIcon } from '@heroicons/vue/24/outline';
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
import { useFetchData } from '@/composables/useFetchData';

export default {
  name: 'OrderReschedule',
  components: {
    InformationCircleIcon,
    flatPickr,
  },
  data() {
    return {
      selectedOrders: [],
      rescheduleForm: {
        datetime: '',
      },
      role: '',
      flatpickrConfig: {
        enableTime: true,
        dateFormat: 'Y-m-d H:i',
        minDate: 'today',
        time_24hr: true,
        minuteIncrement: 30,
      },
      isLoading: false,
    };
  },
  computed: {
    layoutComponent() {
      switch (this.role) {
        case 'dealer': return DealerLayout;
        case 'operator': return OperatorLayout;
        default: return 'div';
      }
    },
    apiBaseUrl() {
      return this.role === 'dealer' ? 'dealer' : 'operator';
    }
  },
  created() {
    this.role = localStorage.getItem('role') || 'dealer';
    console.log('Route state:', this.$route.state);
    console.log('Route params:', this.$route.params);

    const routeState = this.$route?.state || {};
    const navigationState = window.history?.state?.state || {};
    const selectedOrders = routeState.selectedOrders || navigationState.selectedOrders;

    if (Array.isArray(selectedOrders) && selectedOrders.length > 0) {
      console.log('Selected orders found in navigation:', selectedOrders);
      this.selectedOrders = selectedOrders;
    } else {
      console.warn('No selected orders in route state, checking sessionStorage...');

      const storedOrders = sessionStorage.getItem('selectedOrdersForReschedule');
      if (storedOrders) {
        try {
          const parsed = JSON.parse(storedOrders);
          if (Array.isArray(parsed)) {
            this.selectedOrders = parsed;
            console.log('Loaded orders from sessionStorage:', this.selectedOrders);
          } else {
            console.warn('Stored orders are not an array.');
            this.selectedOrders = [];
          }
        } catch (err) {
          console.error('Failed to parse orders from sessionStorage:', err);
          this.selectedOrders = [];
        }
      } else {
        console.error('No selected orders found in sessionStorage either.');
        this.selectedOrders = [];
      }
    }
  },
  methods: {
    redirectToOrders() {
      this.$toast.error('No orders selected for rescheduling');
      this.$router.push({ name: this.role === 'dealer' ? 'DealerOrders' : 'OperatorOrders' });
    },
    async submitReschedule() {
      this.isLoading = true;

      try {
        const remark = this.rescheduleForm.remarkType === 'Other'
          ? this.rescheduleForm.customRemark
          : this.rescheduleForm.remarkType;

        const globalDatetime = this.rescheduleForm.datetime;

        const reschedules = this.selectedOrders.map(order => {
          const datetime = order.datetime || globalDatetime;

          if (!datetime) {
            throw new Error(`Missing datetime for order ID ${order.id}`);
          }

          const [date, time] = datetime.split(' ');
          return {
            hsrp_request_id: order.hsrp_request_id,
            date,
            time,
          };
        });

        const requestData = {
          reschedules,
          remark,
        };

        const { data, fetchData } = useFetchData(
          `${this.$apiBase}/${this.apiBaseUrl}/reschedule`
        );
        await fetchData({
          method: 'POST',
          body: requestData,
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (data.value?.status) {
          this.$toast.success('Orders rescheduled successfully!');
          this.$router.push({
            name: this.role === 'dealer' ? 'DealerOrders' : 'OperatorOrders',
          });
        } else {
          throw new Error(data.value?.message || 'Failed to reschedule orders');
        }
      } catch (error) {
        console.error('Error rescheduling orders:', error);
        this.$toast.error(error.message || 'An error occurred while rescheduling orders');
      } finally {
        this.isLoading = false;
      }
    }
  },
};
</script>
