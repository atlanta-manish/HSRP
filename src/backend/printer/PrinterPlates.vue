<template>
    <PrinterLayout>
        <div class="flex justify-end mb-4">
            <ExportButtons :data="exportData" :columns="exportColumns" fileName="printer plates" />
        </div>
        <Card title="Printer Plates" widthClass="max-w-7xl mx-auto">
            <div class="overflow-x-auto bg-white rounded backdrop-blur-lg">
                <table class="w-full text-sm text-left text-gray-700 border border-gray-200">
                    <thead class="bg-gray-100 text-gray-800 uppercase">
                        <tr>
                            <th class="px-4 py-2 border-b">Plate ID</th>
                            <th class="px-4 py-2 border-b">Plate Type</th>
                            <th class="px-4 py-2 border-b">Batch No</th>
                            <th class="px-4 py-2 border-b">SKU Code</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="plate in plates" :key="plate.id" class="hover:bg-gray-50 transition">
                            <td class="px-4 py-2 border-b font-medium">{{ plate.plate_id }}</td>
                            <td class="px-4 py-2 border-b">{{ plate.plate_type }}</td>
                            <td class="px-4 py-2 border-b">{{ plate.batch_no }}</td>
                            <td class="px-4 py-2 border-b">{{ plate.sku_id }}</td>
                        </tr>
                        <tr v-if="plates.length === 0">
                            <td colspan="4" class="px-4 py-4 text-center text-gray-500">No data available.</td>
                        </tr>
                    </tbody>
                </table>

            </div>
        </Card>
    </PrinterLayout>
</template>

<script>
import PrinterLayout from '@/layout/PrinterLayout.vue';
import Card from '@/components/Card.vue';
import { useFetchData } from '@/composables/useFetchData';
import ExportButtons from '@/components/admin/ExportButtons.vue';

export default {
    name: 'PrinterPlates',
    components: {
        PrinterLayout,
        Card,
        ExportButtons,
    },
    data() {
        return {
            plates: [],
        }
    },
    created() {
        this.fetchPlates();
    },
    methods: {
        async fetchPlates() {
            try {
                const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/plates`);
                await fetchData({
                    body: {
                        report: true,
                    }
                });
                this.plates = Array.isArray(data.value?.data) ? data.value.data : [];
            } catch (err) {
                console.error('Error fetching plates:', err);
            }
        },
    },
    computed: {
        exportData() {
            return this.plates.map((plate, idx) => ({
                index: idx + 1,
                plate_id: plate.plate_id || '-',
                plate_type: plate.plate_type || '-',
                batch_no: plate.batch_no || '-',
                sku_id: plate.sku_id || '-',
            }));
        },

        exportColumns() {
            return [
                { label: '#', key: 'index' },
                { label: 'Plate ID', key: 'plate_id' },
                { label: 'Plate Type', key: 'plate_type' },
                { label: 'Batch No', key: 'batch_no' },
                { label: 'SKU Code', key: 'sku_id' },
            ];
        }
    }
}
</script>