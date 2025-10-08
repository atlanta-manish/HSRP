<template>
 
    <FactoryInventory/>
   
</template>

<script>
import FactoryLayout from '@/layout/FactoryLayout.vue';
import { useFetchData } from '@/composables/useFetchData';
import FactoryInventory from './FactoryInventory.vue';


export default {
  components: {
    FactoryLayout,FactoryInventory
  },
  name: 'Dashboard',
  data() {
    return {
      user: {},
      message: '',
      isLoading: true,
      authorized: false,
    };
  },
  async created() {
    const { data, message, isLoading, authorized, fetchData, formatDate } = useFetchData(`${this.$apiBase}/factory/dashboard`);

    // Trigger the data fetching
    await fetchData();

    this.user = data.value;
    this.message = message.value;
    this.isLoading = isLoading.value;
    this.authorized = authorized.value;

    if (!this.authorized) {
      this.$auth.logout();
    }
  },
  methods: {
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleString();
    },
  },
};
</script>
