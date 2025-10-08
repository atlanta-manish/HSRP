<template>

    <component :is="layout">
        <div class="p-4">
            <Card title="Printer Inventory" widthClass="max-w-7xl mx-auto">
                <table class="w-full text-sm text-left text-gray-700 border border-gray-200">
                    <thead class="bg-gray-100 text-gray-800 uppercase">
                        <tr>
                            <th class="px-4 py-2 border-b">Printer Name</th>
                            <th class="px-4 py-2 border-b">Address</th>
                            <th class="px-4 py-2 border-b">SKU Code</th>
                            <th class="px-4 py-2 border-b">Quantity</th>
                            <th class="px-4 py-2 border-b">Total Printed</th>
                            <th class="px-4 py-2 border-b">Alert Limit</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(report, index) in reports" :key="index" class="hover:bg-gray-50 transition">
                            <td class="px-4 py-2 border-b">{{ report.printer_name }}</td>
                            <td class="px-4 py-2 border-b">{{ report.address }}</td>
                            <td class="px-4 py-2 border-b">{{ report.sku_code }}</td>
                            <td class="px-4 py-2 border-b"
                                :class="{ 'text-red-600 font-semibold': report.quantity < report.alert_limit }">
                                {{ report.quantity }}
                            </td>
                            <td class="px-4 py-2 border-b">{{ report.total_printed }}</td>
                            <td class="px-4 py-2 border-b">{{ report.alert_limit }}</td>
                        </tr>
                        <tr v-if="reports.length === 0">
                            <td colspan="6" class="px-4 py-4 text-center text-gray-500">No data available.</td>
                        </tr>
                    </tbody>
                </table>

            </Card>
        </div>
    </component>
</template>

<script>
import FactoryLayout from '@/layout/FactoryLayout.vue';
import { useFetchData } from '@/composables/useFetchData';
import ExportButtons from '@/components/admin/ExportButtons.vue';
import AdminLayout from '@/layout/AdminLayout.vue';
import Card from '@/components/Card.vue';
export default {
    name: 'PrinterInventory',
    components: {
        FactoryLayout,
        ExportButtons,
        AdminLayout,
        Card,
    },
    data() {
        return {
            reports: [],
            exportColumns: [
                { label: 'Printer Name', key: 'printer_name' },
                { label: 'Address', key: 'address' },
                { label: 'SKU Code', key: 'sku_code' },
                { label: 'Quantity', key: 'quantity' },
                { label: 'Total Printed', key: 'total_printed' },
                { label: 'Alert Limit', key: 'alert_limit' },
            ],
        };
    },
    mounted() {
        this.fetchReports();
    },
    methods: {
        async fetchReports() {
            try {
                const { data, fetchData } = useFetchData(`${this.$apiBase}/printer-reports`);
                await fetchData({ method: 'POST' });
                this.reports = data.value?.data || [];
            } catch (error) {
                console.error('Error fetching report:', error);
            }
        },
    },
    computed: {
        layout() {
            return localStorage.getItem('role') == 'factory' ? FactoryLayout : AdminLayout;
        }
    }
};
</script>

<style scoped>
table {
    border-collapse: collapse;
}
</style>