<template>
  <GlobalLoader v-if="isLoading" message="Loading ..." />
  <div v-else-if="authorized" class="min-h-screen flex flex-col bg-gray-100">
    <FactoryHeader />
    <main class="flex-1 p-4 md:p-6 lg:p-8">
      <slot :username="user?.name"></slot>
    </main>
  </div>
  <div v-else class="text-center mt-20 text-red-500 text-lg">
    <!-- Unauthorized. Redirecting... -->
  </div>
</template>

<script>
import FactoryHeader from '@/components/headers/FactoryHeader.vue';
import { useFetchData } from '@/composables/useFetchData';

export default {
  components: { FactoryHeader },
  data() {
    return {
      authorized: false,
      isLoading: true,
    };
  },
  async created() {
    const { data, isLoading, authorized, fetchData } = useFetchData(`${this.$apiBase}/factory/dashboard`);
    await fetchData();
    this.isLoading = isLoading.value;
    this.authorized = authorized.value;



    const userStatus = data.value?.data?.user?.status;

    if (userStatus === 'pending') {
      this.$router.push({ name: 'FactoryRegistration' });
    } else if (userStatus === 'inactive') {
      alert('your account is deactivated');
      this.$router.push({ name: 'Home' });
    } else if (userStatus === 'suspended') {
      alert('your account is suspended');
      this.$router.push({ name: 'Home' });
    } else if (userStatus === 'unverified') {
      this.$router.push({ name: 'FactoryUnverified' });
    } else if (userStatus === 'rejected') {
      alert('your account is rejected');
      this.$router.push({ name: 'Home' });
    }


    if (!this.authorized) {
      this.$auth.logout();
      this.$router.push('/login');
    }
  },
  components: { FactoryHeader }
}
</script>
