<template>
    <AdminLayout>
        <Card title="Plate Transactions" widthClass="max-w-7xl mx-auto">
            <div class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm">

                <input v-model="filters.plate_id" type="text" class="border border-gray-300 rounded-md px-1 py-2 w-48"
                    placeholder="Enter Plate ID" />

                <button class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
                    @click="searchOrders()">
                    Search
                </button>
                <button class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
                    @click="resetFilters">
                    Reset
                </button>
            </div>

            <div v-if="plateTransactions.length" class="overflow-x-auto">
                <div v-for="(plate, index) in plateTransactions" :key="index" class="">
                    <div class="mb-6 border rounded shadow overflow-x-auto">
                        <div class="bg-gray-200 text-gray-900 font-semibold px-4 py-2">
                            Plate ID: {{ plate.plate_id }}
                        </div>
                        <div class="flex flex-col gap-0 py-2">
                            <div class="text-xs px-4">SKU: {{ plate.transactions[0].sku_code }}</div>
                            <div class="text-xs px-4">Batch: {{ plate.transactions[0].batch_no }}</div>
                            <div class="text-sm px-4">Order ID: {{ plate.transactions[0].order_id != null ? plate.transactions[0].order_id : "Not Assigned" }}</div>
                        </div>

                        <div class="flex items-center justify-start gap-8 px-4 py-6 overflow-x-auto relative">
                            <template v-for="(txn, idx) in plate.transactions" :key="idx">
                                <div class="flex flex-col items-center min-w-[150px] relative group">
                                    <ArrowLongRightIcon v-if="idx < plate.transactions.length - 1"
                                        class="absolute top-4 left-full ml-2 w-6 h-6 text-blue-400 group-hover:text-blue-600 transition duration-300" />

                                    <div
                                        class="w-8 h-8 rounded-full text-white flex items-center justify-center font-bold shadow"
                                        :class="idx === plate.transactions.length - 1 && txn.type=='Fitted' ? 'bg-green-500' : 'bg-blue-500'">
                                        {{ idx + 1 }}
                                    </div>

                                    <div class="mt-2 text-xs font-semibold text-gray-600 uppercase" :class="idx === plate.transactions.length - 1 && txn.type=='Fitted' ? 'text-green-600' : ''">
                                        {{ txn.type =="Refill" ? "Manufactured" : txn.type }}
                                    </div>
                                    <div 
                                        class="mt-2 px-3 py-2 rounded text-xs text-gray-700 text-left shadow-sm"
                                        :class="idx === plate.transactions.length - 1 && txn.type=='Fitted' ? 'bg-green-50 border-green-200' : 'bg-blue-50 border border-blue-200'">


                                        <div><strong>User:</strong> {{ txn.user_name+" | "+txn.user_code }}</div>
                                        <div><strong>Date:</strong> {{ $formatTicketDate(txn.created_at) }}</div>
                                    </div>
                                </div>
                            </template>
                        </div>
                    </div>

                </div>

                <Pagination v-if="pagination.last_page > 1" :currentPage="pagination.current_page"
                    :lastPage="pagination.last_page" @change-page="changePage" class="my-4 px-4" />
            </div>
            <div v-else>
                <div class="flex flex-col items-center justify-center">
                    <DocumentTextIcon class="w-12 h-12 text-gray-300 mb-4" />
                    <p class="text-lg font-medium text-gray-400">No transactions found</p>
                </div>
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
import Pagination from '@/components/Pagination.vue';
import { DocumentTextIcon, ArrowLongRightIcon } from '@heroicons/vue/24/outline';

export default {
    name: 'PlateTransactions',
    data() {
        return {
            plateTransactions: [],
            plates: [],
            selectedPlate: '',
            pagination: {
                current_page: 1,
                last_page: 1,
                per_page: 5,
                total: 0
            },
            filters: {
                plate_id: '',
            }
        };
    },
    components: {
        AdminLayout,
        BaseButton,
        ExportButtons,
        BaseSelect,
        Card,
        Pagination,
        DocumentTextIcon,
        ArrowLongRightIcon
    },
    methods: {
        normalizeOptions(array, valueKey = 'id', labelKey = 'sku_code') {
            if (!Array.isArray(array)) return {};
            return Object.fromEntries(
                array.map(item => [item[valueKey], item[labelKey]])
            );
        },

        async fetchPlateTransactions(page = 1) {
            let params = [];
            params.push(`page=${page}`);
            params.push(`per_page=${this.pagination.per_page}`);
            params.push(`plate_id=${this.filters.plate_id}`);
            const query = params.length ? `?${params.join('&')}` : '';
            const { data, fetchData } = useFetchData(`${this.$apiBase}/admin/plate-transactions${query}`);

            await fetchData();
            console.log(data.value, 'test2')
            if (data.value?.data?.data?.length) {
                this.plateTransactions = data.value.data.data;

                this.pagination = {
                    current_page: data.value.data.current_page || 1,
                    last_page: data.value.data.last_page || 1,
                    per_page: data.value.data.per_page || 5,
                    total: data.value.data.total || 0
                };
            } else {
                this.plateTransactions = [];
            }


        },
        searchOrders() {
            this.fetchPlateTransactions();
        },

        resetFilters() {
            this.filters = {
                plate_id: '',
            };
            this.fetchPlateTransactions();
        },

        changePage(page) {
            this.pagination.current_page = page;
            this.fetchPlateTransactions(page);
        },
    },

    mounted() {
        this.fetchPlateTransactions();
    },

};
</script>
