<template>
    <AdminLayout>
      <Card title="Daily Orders Summary" widthClass="max-w-7xl mx-auto">
       
        <GlobalLoader v-if="isLoading" message="Loading..." />
        <div v-else>
          <reportContainer :reports="dailyOrders" :columns="columns" />
          <div class="mt-4 flex justify-between items-center">
            <div class="text-sm text-gray-600">
              Showing {{ (pagination.current_page - 1) * pagination.per_page + 1 }} to
              {{ Math.min(pagination.current_page * pagination.per_page, pagination.total) }} of
              {{ pagination.total }} entries
            </div>
            <Pagination :currentPage="pagination.current_page" :lastPage="pagination.last_page" @change-page="goToPage" />
          </div>

        </div>
      </Card>
    </AdminLayout>
  </template>
  
  <script>
  import AdminLayout from '@/layout/AdminLayout.vue';
  import { useFetchData } from '@/composables/useFetchData';  
  import GlobalLoader from '@/components/GlobalLoader.vue'; 
  import Card from '@/components/Card.vue';
  import Pagination from '@/components/Pagination.vue';
  import reportContainer from '@/components/utility/ReportContainer.vue';
  
  export default {
    name: 'DailyOrders',
    components: { AdminLayout, GlobalLoader, Card, Pagination, reportContainer },
    data() {
      return {
        columns : {
          "Date" : 'date',
          "Orders Done" : 'orders_done',
          "Orders Not Done" : 'orders_not_done'
        },
        dailyOrders: [],
        isLoading: true,
        pagination: {
          current_page: 1,
          last_page: 1,
          per_page: 10,
          total: 0,
        },
      }
    },
    methods: {
      goToPage(page) {
        this.fetchDailyOrders(page);
      },
      async fetchDailyOrders(page = this.pagination.current_page) {
        this.isLoading = true;
        this.pagination.current_page = page;
        try {
          const apiBase = this.$apiBase || '' 
          const { data, fetchData } = useFetchData(`${apiBase}/admin/daily-orders?page=${this.pagination.current_page}&per_page=${this.pagination.per_page}`)
          await fetchData({ method: 'POST' })
          if (data.value?.status) {
            const responseData = data.value.data;
            if (Array.isArray(responseData?.data)) {
              this.dailyOrders = responseData.data;
              this.pagination = {
                current_page: responseData.current_page,
                last_page: responseData.last_page,
                per_page: responseData.per_page,
                total: responseData.total,
              };
            } else {
              this.dailyOrders = Array.isArray(responseData) ? responseData : [];
              if (Array.isArray(responseData)) {
                this.pagination.total = responseData.length;
                this.pagination.last_page = 1;
              }
            }
          } else {
            const msg = data.value?.message || 'Failed to fetch daily orders'
            this.$toast && this.$toast.error(msg)
          }
        } catch (err) {
          console.error('Error fetching daily orders:', err)
          this.$toast && this.$toast.error('Error fetching daily orders')
        } finally {
          this.isLoading = false
        }
      }
    },
    mounted() {
      this.fetchDailyOrders()
    }
  }
  </script>
  