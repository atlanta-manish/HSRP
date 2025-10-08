<template>
    <AdminLayout>
        <Card title="Commission Logs" widthClass="max-w-7xl mx-auto">
            <GlobalLoader v-if="isLoading" message="Loading..." />
            <div class="p-4">
                <reportContainer :reports="commissionLogs" :columns="columns" />
                <div class="mt-4 flex justify-end">
                    <Pagination :currentPage="pagination.current_page" :lastPage="pagination.last_page"
                        @change-page="goToPage" />
                </div>
            </div>
        </Card>
    </AdminLayout>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData';
import AdminLayout from '@/layout/AdminLayout.vue';
import Card from '@/components/Card.vue';
import reportContainer from '@/components/utility/ReportContainer.vue';
import Pagination from '@/components/Pagination.vue';
import GlobalLoader from '@/components/GlobalLoader.vue';
export default {
    name: 'CommissionLogs',
    data() {
        return {
            commissionLogs: [],
            pagination: {
                current_page: 1,
                last_page: 1,
                per_page: 10,
                total: 0,
            },
            isLoading: false,
            columns: {
                "State Name": 'state_name',
                "OEM": 'oem_name',
                "Dealer %": 'dealer_commission_percent',
                "Effective From": 'effective_from',
                "Effective To": 'effective_to',
                "Description": 'description'
            },
        }
    },
    components: {
        AdminLayout,
        Card,
        reportContainer,
        Pagination,
        GlobalLoader
    },
    methods: {
        goToPage(page) {
            this.pagination.current_page = page;
            this.fetchData();
        }
    },
    async created() {
        await this.fetchData();
    },
    methods: {
        async fetchData() {
            const { data: commissionLogs, isLoading, fetchData } = useFetchData(`${this.$apiBase}/admin/commission-logs?page=${this.pagination.current_page}&per_page=${this.pagination.per_page}`);
            await fetchData();
            this.isLoading = false;
            this.commissionLogs = commissionLogs.value.data.data;
            for (let i = 0; i < this.commissionLogs.length; i++) {
                this.commissionLogs[i].effective_to = this.commissionLogs[i].effective_to ? this.commissionLogs[i].effective_to : 'Currently Active';
            }
            this.pagination = {
                current_page: commissionLogs.value.data.current_page,
                last_page: commissionLogs.value.data.last_page,
                per_page: commissionLogs.value.data.per_page,
                total: commissionLogs.value.data.total,
            };
        }
    }
}
</script>
