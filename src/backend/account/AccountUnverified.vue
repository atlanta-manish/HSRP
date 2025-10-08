<template>
    <div class="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div class="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
            <ShieldExclamationIcon class="w-20 h-20 text-yellow-500 mx-auto mb-6" />
            <h1 class="text-2xl font-semibold text-gray-800 mb-2">
                Account Pending Verification
            </h1>
            <p class="text-gray-600 mb-6">
                Your account is currently under review. You’ll be notified once verification is complete.
            </p>
            <LogoutButton />
        </div>
    </div>
</template>

<script>
import LogoutButton from '@/components/LogoutButton.vue';
import { ShieldExclamationIcon } from '@heroicons/vue/24/outline';

export default {
    name: 'UnverifiedLandingPage',
    components: {
        ShieldExclamationIcon, LogoutButton
    },

};
</script>