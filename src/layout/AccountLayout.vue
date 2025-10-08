<template>
  <GlobalLoader v-if="isLoading" message="Loading ..." />
  <div v-else-if="authorized" class="min-h-screen flex flex-col">
    <AccountHeader />
    <main class="flex-1 p-4 md:p-6 lg:p-8">
      <slot ></slot>
    </main>
  </div>
  <div v-else class="text-center mt-20 text-red-500 text-lg">
    <!-- Unauthorized. Redirecting... -->
  </div>
</template>

<script>
import AccountHeader from '@/components/headers/AccountHeader.vue';
import { useFetchData } from '@/composables/useFetchData';

export default {
  data() {
    return {
      authorized: false,
      isLoading: true,
    };
  },
   components: { AccountHeader },
  async created() {
    const { data, isLoading, authorized, fetchData } = useFetchData(`${this.$apiBase}/account/dashboard`);
    await fetchData();
    this.isLoading = isLoading.value;
    this.authorized = authorized.value;



    const userStatus = data.value?.data?.user?.status;
    
    this.$emit('update:totalOrders', data.value?.data?.totalOrder ?? 0);
    this.$emit('update:pendingRequestCount', data.value?.data?.pendingRequestCount ?? 0);
    this.$emit('update:ordersDone', data.value?.data?.ordersDone ?? 0);


    if (userStatus === 'pending') {
      this.$router.push({ name: 'AccountRegistration' });
    } else if (userStatus === 'inactive') {
      alert('your account is deactivated');
      this.$router.push({ name: 'Home' });
    } else if (userStatus === 'suspended') {
      alert('your account is suspended');
      this.$router.push({ name: 'Home' });
    } else if (userStatus === 'unverified') {
      this.$router.push({ name: 'AccountUnverified' });
    } else if (userStatus === 'rejected') {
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
