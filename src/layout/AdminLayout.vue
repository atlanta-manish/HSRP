<template>
  <GlobalLoader v-if="isLoading" message="Loading ..." />
  <div v-else-if="authorized" class="min-h-screen flex flex-col bg-gray-100">
    <AdminHeader />
    <main class="flex-1 p-4 md:p-6 lg:p-8">
      <slot :username="user?.name"></slot>
    </main>
  </div>
  <div v-else class="text-center mt-20 text-red-500 text-lg">
    <!-- Unauthorized. Redirecting... -->
  </div>
</template>

<script>
import AdminHeader from "@/components/headers/AdminHeader.vue";
import { useFetchData } from "@/composables/useFetchData";

export default {
  data() {
    return {
      authorized: false,
      isLoading: true,
      user: {},
      dashboardMessage: "",
    };
  },
  async created() {
    const { data, isLoading, authorized, fetchData } = useFetchData(
      `${this.$apiBase}/admin/dashboard`
    );
    await fetchData();
    // console.log("data==========", data);
    this.isLoading = isLoading.value;
    this.authorized = authorized.value;

    if (data.value && data.value.data && data.value.data.user) {
      this.user = data.value.data.user;
      this.dashboardMessage = data.value.data.message || "";

      // Emit the total operators and members to parent component
      if (data.value.data.totaloperators !== undefined) {
        this.$emit("update:totalOperators", data.value.data.totaloperators);
      }
      if (data.value.data.totalmembers !== undefined) {
        this.$emit("update:totalMembers", data.value.data.totalmembers);
      }
    }

    if (!this.authorized) {
      this.$auth.logout();
      this.$router.push("/login");
    }
  },
  components: { AdminHeader },
};
</script>

<style scoped>
/* Layout styles */
</style>
