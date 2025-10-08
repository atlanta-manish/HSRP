<template>
    <AdminLayout>
     <ZoneManager/>
     </AdminLayout>
</template>

<script>
import ServiceableState from '@/components/ZoneManagement/ServiceableState.vue';
import ZoneManager from '@/components/ZoneManagement/ZoneManager.vue';
import AdminLayout from '@/layout/AdminLayout.vue';
export default {
    
    components: {ZoneManager,AdminLayout },
   
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>