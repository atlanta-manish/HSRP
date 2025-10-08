<template>

    <AdminLayout>
        <GlobalLoader v-if="isLoading" message="Loading..." />
        <div class="p-4">
            <Card title="Commissions Report" widthClass="max-w-7xl mx-auto">
          <reportContainer :reports="commissionLogs" :columns="columns" />
          <div class="mt-4 flex justify-end">
            <Pagination :currentPage="pagination.current_page" :lastPage="pagination.last_page" @change-page="goToPage" />
          </div>
        </Card>
        </div>
    </AdminLayout>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData';
import AdminLayout from '@/layout/AdminLayout.vue';
import Card from '@/components/Card.vue';
import reportContainer from '@/components/utility/ReportContainer.vue';
import Pagination from '@/components/Pagination.vue';
import GlobalLoader from '@/components/GlobalLoader.vue';

export default{
    data (){
        return {
            commissionLogs : [],
            pagination: {
                current_page: 1,
                last_page: 1,
                per_page: 10,
                total: 0,
            },
            isLoading : false,
            columns : {
                "Name" : 'name',
                "Phone" : 'phone',
                "Amount" : 'amount',
                "Order ID" : 'order_id',
                "Created At" : 'created_at'
            },
        }
    },
    components :{
        AdminLayout,
        Card,
        reportContainer,
        Pagination,
        GlobalLoader
    },
    methods:{
        goToPage(page) {
            if (page >= 1 && page <= this.pagination.last_page) {
                this.pagination.current_page = page;
                this.fetchCommissionLogs(page);
            }
        },
        async fetchCommissionLogs(page = 1) {
            this.isLoading = true;
            const url = `${this.$apiBase}/admin/commissions-report?page=${page}&per_page=${this.pagination.per_page}`;
            const { data, fetchData } = useFetchData(url);
            await fetchData();
            this.isLoading = false;

            if (data.value && data.value.status) {
                // If paginated
                if (data.value.data && Array.isArray(data.value.data.data)) {
                    this.commissionLogs = data.value.data.data;
                    this.pagination = {
                        current_page: data.value.data.current_page,
                        last_page: data.value.data.last_page,
                        per_page: data.value.data.per_page,
                        total: data.value.data.total,
                    };
                } else {
                    // Non-paginated fallback
                    this.commissionLogs = data.value.data || [];
                    this.pagination = {
                        current_page: 1,
                        last_page: 1,
                        per_page: this.pagination.per_page,
                        total: this.commissionLogs.length,
                    };
                }
            } else {
                this.$toast.error('Failed to fetch commission logs');
            }
        }
    },
    mounted(){
        this.fetchCommissionLogs();
    }
}


</script>