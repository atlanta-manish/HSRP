<template>
    <PrinterLayout>
        <div class="p-4">
            <h1 class="text-xl font-bold mb-4">Printer Map Orders</h1>
            <div class="flex items-center justify-center mb-4">
                <BaseButton variant="primary" @click="mapOrders">Map Orders</BaseButton>
            </div>
            <div class="overflow-x-auto bg-white rounded backdrop-blur-lg">
                <table class="min-w-full text-left text-sm">
                    <thead class="bg-blue-50 text-gray-700 tracking-wider text-xs font-semibold">
                        <tr>
                            <th class="px-3 py-3">Order ID</th>
                            <th class="px-3 py-3">Dealer Name</th>
                            <th class="px-3 py-3">Vehicle Type</th>
                            <th class="px-3 py-3">Plate Type</th>
                            <th class="px-3 py-3">Document</th>
                            <th class="px-3 py-3">Plate ID</th>
                            <th class="px-3 py-3">Manual Plate ID</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-indigo-100">
                        <tr v-for="order in orders" :key="order.id"
                            class="hover:bg-indigo-50/70 transition duration-200">
                            <td class="px-3 py-4 font-medium text-gray-800">{{ order.order_id }}</td>
                            <td class="px-3 py-4 text-gray-700">{{ order.dealer_name }}</td>
                            <td class="px-3 py-4 text-gray-700">{{ order.vehicle_type }}</td>
                            <td class="px-3 py-4 text-gray-700">{{ order.plate_type }}</td>
                            <td class="px-3 py-4 text-blue-600 underline">
                                <a v-if="order.doc_url" :href="order.doc_url" target="_blank" rel="noopener noreferrer">
                                    View
                                </a>
                                <span v-else class="text-gray-400">Document Not Applicable</span>
                            </td>


                            <!-- Select Column -->
                            <td class="px-3 py-4 text-gray-700">
                                <template v-if="order.plate_type === 'both'">
                                    <!-- Front Plate -->
                                    <select v-model="order.plate_id_front"
                                        class="mb-2 w-full border border-gray-300 px-2 py-2 rounded-md focus:ring-2 focus:ring-blue-300 text-sm">
                                        <option disabled value="">Select Front Plate ID</option>
                                        <option v-for="plate in plates" :key="'front-' + plate.plate_id"
                                            :value="plate.plate_id">
                                            {{ plate.plate_id }}
                                        </option>
                                    </select>

                                    <!-- Rear Plate -->
                                    <select v-model="order.plate_id_rear"
                                        class="w-full border border-gray-300 px-2 py-2 rounded-md focus:ring-2 focus:ring-blue-300 text-sm">
                                        <option disabled value="">Select Rear Plate ID</option>
                                        <option v-for="plate in plates" :key="'rear-' + plate.plate_id"
                                            :value="plate.plate_id">
                                            {{ plate.plate_id }}
                                        </option>
                                    </select>
                                </template>

                                <template v-else>
                                    <select v-model="order.plate_id"
                                        class="w-full border border-gray-300 px-2 py-2 rounded-md focus:ring-2 focus:ring-blue-300 text-sm">
                                        <option disabled value="">Select Plate ID</option>
                                        <option v-for="plate in plates" :key="plate.plate_id" :value="plate.plate_id">
                                            {{ plate.plate_id }}
                                        </option>
                                    </select>
                                </template>
                            </td>

                            <!-- Input Column -->
                            <td class="px-3 py-4 text-gray-700">
                                <template v-if="order.plate_type === 'both'">
                                    <!-- Front Input -->
                                    <input v-model="order.plate_id_front" type="text"
                                        placeholder="Or enter front manually"
                                        class="mb-2 w-full border border-gray-300 px-2 py-2 rounded-md focus:ring-2 focus:ring-blue-300 text-sm" />
                                    <!-- Rear Input -->
                                    <input v-model="order.plate_id_rear" type="text"
                                        placeholder="Or enter rear manually"
                                        class="w-full border border-gray-300 px-2 py-2 rounded-md focus:ring-2 focus:ring-blue-300 text-sm" />
                                </template>

                                <template v-else>
                                    <input v-model="order.plate_id" type="text" placeholder="Or enter manually"
                                        class="w-full border border-gray-300 px-2 py-2 rounded-md focus:ring-2 focus:ring-blue-300 text-sm" />
                                </template>
                            </td>

                        </tr>
                    </tbody>


                </table>
            </div>

        </div>
    </PrinterLayout>
</template>

<script>
import PrinterLayout from '@/layout/PrinterLayout.vue';
import { useFetchData } from '@/composables/useFetchData';
import BaseButton from '@/components/BaseButton.vue';

export default {
    name: 'PrinterMapOrders',
    components: {
        PrinterLayout,
        BaseButton,
    },
    data() {
        return {
            orders: [],
            plates: [],
        };
    },
    mounted() {
        this.fetchOrders();
        this.fetchPlates();
    },
    methods: {
        async fetchOrders() {
            try {
                const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/get-map-orders`);
                await fetchData();

                this.orders = data.value.data.map(order => ({
                    ...order,
                    plate_id: '', // for single plate
                    plate_id_front: '', // for front plate (when type is 'both')
                    plate_id_rear: '',  // for rear plate (when type is 'both')
                }));
            } catch (err) {
                console.error('Error fetching orders:', err);
            }
        },
        async fetchPlates() {
            try {
                const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/plates`);
                await fetchData();
                this.plates = Array.isArray(data.value?.data) ? data.value.data : [];

            } catch (err) {
                console.error('Error fetching plates:', err);
            }
        },
        async mapOrders() {
            const payload = [];

            for (const order of this.orders) {
                const { order_id, plate_id, plate_id_front, plate_id_rear } = order;

                const hasOneButNotBoth =
                    (plate_id_front && !plate_id_rear) || (!plate_id_front && plate_id_rear);

                if (hasOneButNotBoth) {
                    this.$toast.error(`Both front and rear plate IDs are required for order ${order_id}.`);
                    return;
                }

                if (plate_id) {
                    payload.push({ plate_id, order_id });
                }

                if (plate_id_front && plate_id_rear) {
                    payload.push({ plate_id: plate_id_front, order_id });
                    payload.push({ plate_id: plate_id_rear, order_id });
                }
            }


            try {
                if (payload.length === 0) {
                    this.$toast.error('No orders to map');
                    return;
                }
                const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/map-orders`, {
                });
                await fetchData({
                    body: payload,
                });
                
                if (data.value.status && data.value.data) {
                    this.$toast.success("Orders mapped successfully");
                    this.fetchOrders();
                    this.fetchPlates();
                } else {
                    this.$toast.error('Failed to map orders');
                }
            } catch (error) {
                console.error('Failed to map orders:', error);
                this.$toast.error('Failed to map orders');
            }
        }

    },
    watch: {
        orders: {
            handler(newOrders) {
                const seen = new Set();

                newOrders.forEach(order => {
                    if (order.plate_type === 'both') {
                        // Front
                        if (order.plate_id_front && seen.has(order.plate_id_front)) {
                            order.plate_id_front = '';
                        } else if (order.plate_id_front) {
                            seen.add(order.plate_id_front);
                        }

                        // Rear
                        if (order.plate_id_rear && seen.has(order.plate_id_rear)) {
                            order.plate_id_rear = '';
                        } else if (order.plate_id_rear) {
                            seen.add(order.plate_id_rear);
                        }
                    } else {
                        if (order.plate_id && seen.has(order.plate_id)) {
                            order.plate_id = '';
                        } else if (order.plate_id) {
                            seen.add(order.plate_id);
                        }
                    }
                });
            },
            deep: true
        }
    }

};
</script>

<style scoped>
table {
    border-collapse: collapse;
    width: 100%;
}

th,
td {
    text-align: left;
}
</style>