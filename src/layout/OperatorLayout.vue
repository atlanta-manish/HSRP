  <template>
    <GlobalLoader v-if="isLoading" message="Loading ..." />
    <div v-else-if="authorized" class="min-h-screen flex flex-col bg-gray-100">
      <OperatorHeader />
      <main class="flex-1 p-4 md:p-6 lg:p-8">
        <slot :username="user?.name" :statusMap="statusMap"></slot>
      </main>
    </div>
    <div v-else class="text-center mt-20 text-red-500 text-lg">
      <!-- Unauthorized. Redirecting... -->
    </div>
  </template>
  
  <script>
   import OperatorHeader from '@/components/headers/OperatorHeader.vue';
  import { useFetchData } from '@/composables/useFetchData';
  
  export default {
    components: { OperatorHeader },
    data() {
      return {
        authorized: false,
        isLoading: true,
        statusMap :{
        1:'Registration',
        2:'OTP Verified',
        3:'Vehicle Registered',
        4:'Delivery Mode Selected',
        5:'Appointment Booked',
        6:'Payment Completed',
        7:'Received from Printer',
        8:'Completed',
        9:'Order Rescheduled',
        10:'Cancelled',
        11:'Shipped by Printer',
        12:'Received by Printer',
      },
      };
    },
    async created() {
      const { data, isLoading, authorized, fetchData } = useFetchData(`${this.$apiBase}/operator/dashboard`);
      await fetchData();
      this.isLoading = isLoading.value;
      this.authorized = authorized.value;
      if (data.value && data.value.data.user.status === 'pending') {
        this.$router.push({ name: 'OperatorRegistration' });
      }
  
      if (data.value && data.value.data.user.status === 'inactive') {
        alert('your account is deactivated');
        this.$router.push({ name: 'Home' });
      }
      if (data.value && data.value.data.user.status === 'suspended') {
        alert('your account is suspended');
        this.$router.push({ name: 'Home' });
      }
  
      if (data.value && data.value.data.user.status === 'unverified') {
        this.$router.push({ name: 'OperatorUnverified' });
      }
  
      if (data.value && data.value.data.user.status === 'rejected') {
        alert('your account is rejected');
        this.$router.push({ name: 'Home' });
      }
  
      if (!this.authorized) {
        this.$auth.logout();
        this.$router.push('/login');
      }
    },
    
  }
  </script>
  