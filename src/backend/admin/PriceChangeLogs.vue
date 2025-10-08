<template>
    <AdminLayout>
        <Card title="Pricing Change Logs" widthClass="max-w-7xl mx-auto">
            <template #head>
                <div class="flex flex-wrap items-center gap-4">
                    <p class="text-base font-semibold text-gray-700">Filter by SKU Code</p>
                    <BaseSelect v-model="selectedPlate" :options="plates" :label="sku_code"
                        placeholder="Select SKU Code" />
                    <BaseButton @click="submitSkuSelection">Submit</BaseButton>
                    <ExportButtons :data="exportData" :columns="exportColumns" fileName="pricing logs" />
                </div>
            </template>

            <div class="overflow-x-auto">
                <table class="w-full text-sm text-left text-gray-700 border border-gray-200">
                    <thead class="bg-gray-100 text-gray-800 uppercase">
                        <tr>
                            <th class="px-4 py-2 border-b">SKU ID</th>
                            <th class="px-4 py-2 border-b">State ID</th>
                            <th class="px-4 py-2 border-b">OEM ID</th>
                            <th class="px-4 py-2 border-b">Issue Type</th>
                            <th class="px-4 py-2 border-b">Changed By</th>
                            <th class="px-4 py-2 border-b">Changed At</th>
                            <th class="px-4 py-2 border-b">Delivery Mode</th>
                            <th class="px-4 py-2 border-b">Vehicle Category</th>
                            <th class="px-4 py-2 border-b">Vehicle Class</th>
                            <th class="px-4 py-2 border-b">Base Charge</th>
                            <th class="px-4 py-2 border-b">Delivery Charge</th>
                            <th class="px-4 py-2 border-b">GST</th>
                            <th class="px-4 py-2 border-b">Plate Type</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="log in pricingLogs" :key="log.id" class="hover:bg-gray-50 transition">
                            <td class="px-4 py-2 border-b">{{ log.sku_id }}</td>
                            <td class="px-4 py-2 border-b">{{ states[log.state_id] }}</td>
                            <td class="px-4 py-2 border-b">{{ OemOptions[log.oem_id] }}</td>
                            <td class="px-4 py-2 border-b">{{ log.issue_type }}</td>
                            <td class="px-4 py-2 border-b">{{ log.changed_by }}</td>
                            <td class="px-4 py-2 border-b">{{ $formatDate(log.updated_at) }}</td>
                            <td class="px-4 py-2 border-b">{{ log.change_message.delivery_mode }}</td>
                            <td class="px-4 py-2 border-b">{{ log.change_message.vehicle_category }}</td>
                            <td class="px-4 py-2 border-b">{{ log.change_message.vehicle_class }}</td>
                            <td class="px-4 py-2 border-b">₹{{ log.change_message.base_charge }}</td>
                            <td class="px-4 py-2 border-b">₹{{ log.change_message.delivery_charge }}</td>
                            <td class="px-4 py-2 border-b">₹{{ log.change_message.gst }}</td>
                            <td class="px-4 py-2 border-b">{{ log.change_message.plate_type }}</td>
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
import BaseButton from '@/components/BaseButton.vue';
import ExportButtons from '@/components/admin/ExportButtons.vue';
import BaseSelect from '@/components/BaseSelect.vue';
import Card from '@/components/Card.vue';
export default {
    name: 'Reports',
    data() {
        return {
            pricingLogs: [],
            states: {},
            plates: [],
            selectedPlate: '',
            OemOptions: {},
        };
    },
    components: { AdminLayout, BaseButton, ExportButtons, BaseSelect, Card },
    methods: {
        normalizeOptions(array, valueKey = 'id', labelKey = 'sku_code') {
            if (!Array.isArray(array)) return {};
            return Object.fromEntries(
                array.map(item => [item[valueKey], item[labelKey]])
            );
        },
        async fetchPricingLogs() {
            const { data, fetchData } = useFetchData(`${this.$apiBase}/admin/price-logs`);
            await fetchData({
                body: { sku_id: this.selectedPlate },
            });
            this.pricingLogs = data.value.data;
            //console.log(this.pricingLogs, 'pricing logs');
        },
        async getSkuCode() {
            const { data, fetchData } = useFetchData(`${this.$apiBase}/admin/get-sku-code`);
            await fetchData({ method: 'POST' });
            if (data.value && Array.isArray(data.value.data)) {
                this.plates = this.normalizeOptions(data.value.data);
              //  console.log(this.plates, 'stored plates');
            } else {
                this.plates = [];
               // console.warn('No plates data received');
            }
        },

        async fetchStates() {
            const { data, fetchData } = useFetchData(`${this.$apiBase}/get-states`);
            await fetchData({ method: 'POST' });



            if (data?.value?.status && Array.isArray(data.value.data)) {
                this.states = Object.fromEntries(
                    data.value.data.map(item => [item.id, item.name])
                );
            }
        },
        async fetchOem() {
            const { data, fetchData } = useFetchData(`${this.$apiBase}/get-oem`);
            await fetchData();

            if (data.value && data.value.status) {
                const formatted = {};
              //  console.log(data.value.data,"<- oem")
                data.value.data.forEach(oem => {
                    formatted[oem.id] = `${oem.name} (${oem.user_code})`;
                });
                this.OemOptions = formatted;
               
            }
        },

        submitSkuSelection() {
            if (!this.selectedPlate) {
                this.$toast.error('Please select a SKU code');
                return;
            }

            this.fetchPricingLogs();
        },
    },

    mounted() {
        this.fetchPricingLogs()
        this.fetchStates();
        this.fetchOem();
        this.getSkuCode();
    },
    computed: {

        exportColumns() {
            return [
                { label: '#', key: 'index' },
                { label: 'SKU ID', key: 'sku_id' },
                { label: 'State ID', key: 'state_id' },
                { label: 'OEM ID', key: 'oem_id' },
                { label: 'Issue Type', key: 'issue_type' },
                { label: 'Changed By', key: 'changed_by' },
                { label: 'Changed At', key: 'changed_at' },
                { label: 'Delivery Mode', key: 'delivery_mode' },
                { label: 'Vehicle Category', key: 'vehicle_category' },
                { label: 'Vehicle Class', key: 'vehicle_class' },
                { label: 'Base Charge', key: 'base_charge' },
                { label: 'Delivery Charge', key: 'delivery_charge' },
                { label: 'GST', key: 'gst' },
                { label: 'Plate Type', key: 'plate_type' },
            ];
        },

        exportData() {
            return this.pricingLogs.map((m, i) => ({
                index: (this.pagination?.current_page - 1) * (this.pagination?.per_page || 0) + i + 1,
                sku_id: m.sku_id,
                state_id: this.states?.[m.state_id] || m.state_id,
                oem_id: this.OemOptions?.[m.oem_id] || m.oem_id,
                issue_type: m.issue_type,
                changed_by: m.changed_by,
                changed_at: this.formatDate ? this.formatDate(m.updated_at) : m.updated_at,
                delivery_mode: m.change_message?.delivery_mode || '',
                vehicle_category: m.change_message?.vehicle_category || '',
                vehicle_class: m.change_message?.vehicle_class || '',
                base_charge: m.change_message?.base_charge || '',
                delivery_charge: m.change_message?.delivery_charge || '',
                gst: m.change_message?.gst || '',
                plate_type: m.change_message?.plate_type || '',
            }));
        }
    }
};
</script>