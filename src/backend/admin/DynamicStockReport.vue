<template>
    <AdminLayout>
        <Card title="Current Plate Stock Summary" widthClass="max-w-7xl mx-auto">

            <div class="flex flex-wrap items-center gap-4">
                <p class="text-base font-semibold text-gray-700">Low stock will be shown in red</p>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-sm text-left text-gray-700 border border-gray-200">
                    <thead class="bg-gray-100 text-gray-800 uppercase">
                        <tr>
                            <th class="px-4 py-2 border-b">SKU Code</th>
                            <th class="px-4 py-2 border-b">Last 30 Days Dispatched</th>
                            <th class="px-4 py-2 border-b">Current Quantity</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(item, index) in stock" :key="index" class="hover:bg-gray-50 transition">
                            <td class="px-4 py-2 border-b">{{ item[0] }}</td>
                            <td class="px-4 py-2 border-b">{{ item[1] }}</td>
                            <td class="px-4 py-2 border-b font-semibold" :class="stockClass(item)">
                                {{ item[2] }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </Card>

    </AdminLayout>
</template>

<script>
import AdminLayout from '@/layout/AdminLayout.vue';
import { useFetchData } from '@/composables/useFetchData';
import Card from '@/components/Card.vue';
export default {
    components: {
        AdminLayout,
        Card,
    },
    data() {
        return {
            stock: [],
            isLoading: true,
            navratri: [
                { year: 2025, start_date: '2025-09-22', end_date: '2025-09-30' },
                { year: 2026, start_date: '2026-10-11', end_date: '2026-10-19' },
                { year: 2027, start_date: '2027-09-30', end_date: '2027-10-08' },
            ],
            shrad: [
                { year: 2025, start_date: '2025-09-07', end_date: '2025-09-21' },
                { year: 2026, start_date: '2026-09-26', end_date: '2026-10-10' },
                { year: 2027, start_date: '2027-09-15', end_date: '2027-09-29' },
            ],
        };
    },
    mounted() {
        this.getDynamicReport();
    },
    methods: {
        async getDynamicReport() {
            const { data, isLoading, fetchData } = useFetchData(`${this.$apiBase}/admin/dynamic-stock-report`);
            await fetchData();
            this.isLoading = isLoading.value;

            if (data.value.status) {
                this.stock = data.value.data;
            }

        },
        stockClass(item) {
            const today = new Date();
            const year = today.getFullYear();
            const dispatched = item[1];
            const currentQty = item[2];

            const inPeriod = (periods) => {
                const p = periods.find(p => p.year === year);
                if (!p) return false;
                const start = new Date(p.start_date);
                const end = new Date(p.end_date);
                return today >= start && today <= end;
            };

            let thresholdDivisor = 3;
            if (inPeriod(this.navratri)) {
                thresholdDivisor = 2;
            } else if (inPeriod(this.shrad)) {
                thresholdDivisor = 5;
            }

            return currentQty <= dispatched / thresholdDivisor
                ? 'text-red-600'
                : 'text-green-700';
        },
    }
};
</script>