<template>
    <component :is="layout">
        <GlobalLoader v-if="loading" message="Loading..." />
        <div v-else>
            <div class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm">

                <labe>From :</labe>
                <input v-model="filters.from" type="date" class="border border-gray-300 rounded-md px-4 py-2 w-40" />
                <labe>To :</labe>
                <input v-model="filters.to" type="date" class="border border-gray-300 rounded-md px-4 py-2 w-40" />


                <button class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
                    @click="getPrinterDispatchReport(1)">Search</button>
                <button class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
                    @click="resetFilters">Reset</button>
                <ExportButtons :data="exportData" :columns="exportColumns" fileName="hsrp_orders" />

            </div>
            <div class="grid gap-6">
                <div v-for="(group, printerId) in groupedByPrinter" :key="printerId"
                    class="border rounded-2xl shadow p-4 bg-white">
                    <h2 class="text-lg font-semibold text-gray-800 mb-4">
                        Printer: {{ group[0].printer_name }} ({{ group[0].printer_code }})
                    </h2>
                    <table class="min-w-full bg-white border border-gray-300 rounded overflow-hidden">
                        <thead class="bg-gray-100">
                            <tr>
                                <th class="px-4 py-2 text-left text-sm font-semibold text-gray-700">SKU Code</th>
                                <th class="px-4 py-2 text-left text-sm font-semibold text-gray-700">Total Dispatched
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in group" :key="index" class="border-t">
                                <td class="px-4 py-2 text-sm text-gray-800">{{ item.sku_code }}</td>
                                <td class="px-4 py-2 text-sm text-gray-800">{{ item.total_dispatched }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>


        </div>
    </component>
</template>


<script>
import AdminLayout from '@/layout/AdminLayout.vue';
import PrinterLayout from '@/layout/PrinterLayout.vue';
import GlobalLoader from '../GlobalLoader.vue';
import { useFetchData } from '@/composables/useFetchData';
import ExportButtons from '@/components/admin/ExportButtons.vue';

export default {
    name: 'PrinterDispatchReport',
    components: {
        AdminLayout,
        PrinterLayout,
        ExportButtons
    },
    methods: {
        async getPrinterDispatchReport(page = 1) {
            const { data, fetchData } = useFetchData(`${this.$apiBase}/printer-dispatch-report?from=${this.filters.from}&to=${this.filters.to}`);
            await fetchData();
            if (data.value && data.value.status) {
                this.printerDispatchReport = data.value.data;
            } else {
                this.$toast.error("Failed to fetch Printer Dispatch Report");
            }
        },
        applyFilters() {
            this.getPrinterDispatchReport();
        },
        resetFilters() {
            this.filters.from = '';
            this.filters.to = '';
            this.getPrinterDispatchReport();
        }
    },
    data() {
        return {
            role: null,
            loading: false,
            printerDispatchReport: [],
            filters: {
                from: '',
                to: ''
            }
        }
    },
    computed: {
        layout() {
            this.role = localStorage.getItem('role');
            if (this.role === 'printer') {
                return PrinterLayout;
            } else if (this.role === 'admin') {
                return AdminLayout;
            }
        },
        exportColumns() {
            return [
                { label: 'Printer Code', key: 'printer_code' },
                { label: 'SKU Code', key: 'sku_code' },
                { label: 'Total Dispatched', key: 'total_dispatched' }
            ];
        },
        exportData() {
            return this.printerDispatchReport.map(wrapper => {
                const item = wrapper._custom?.value || wrapper; // fallback to wrapper if already plain
                return {
                    printer_code: item.printer_code,
                    sku_code: item.sku_code,
                    total_dispatched: item.total_dispatched
                };
            });
        },
        groupedByPrinter() {
            return this.printerDispatchReport.reduce((acc, item) => {
                if (!acc[item.printer_id]) acc[item.printer_id] = [];
                acc[item.printer_id].push(item);
                return acc;
            }, {});
        }
    },
    created() {
        this.getPrinterDispatchReport();
    },
    watch: {
        printerDispatchReport: {
            handler(newVal) {
                const grouped = this.groupedByPrinter;
                console.log('Grouped by printer:', grouped);
            },
            deep: true,
            immediate: true
        }
    }

}


</script>