<template>
    <DefaultLayout>
        <div class="min-h-screen flex items-center justify-center bg-cover bg-center relative"
            style="background-image: url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80');">
            <!-- Overlay -->
            <div class="absolute inset-0 bg-black bg-opacity-70 backdrop-blur-sm"></div>

            <!-- Global Loader -->
            <GlobalLoader v-if="isLoading" message="Sending reset link..." />

            <!-- Glassmorphic Card -->
            <div
                class="relative z-10 bg-white bg-opacity-20 backdrop-blur-lg shadow-2xl rounded-3xl px-10 py-12 w-full max-w-md border border-white border-opacity-20">
                <h1 class="text-3xl font-extrabold text-center text-white mb-6 tracking-wide drop-shadow">
                    Forgot Password
                </h1>

                <form @submit.prevent="submitForgotPassword" class="space-y-6">
                    <p v-if="message" :class="messageType === 'error' ? 'text-red-500' : 'text-green-500'"
                        class="text-center font-medium">
                        {{ message }}
                    </p>
                    <div>
                        <label for="email" class="block text-sm font-medium text-white mb-1">Email</label>
                        <input id="email" type="email" v-model="email" autocomplete="email"
                            placeholder="you@example.com"
                            class="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none transition" />
                        <p v-if="errors.email" class="text-xs text-red-500 mt-1">{{ errors.email[0] }}</p>
                    </div>
                    <button type="submit"
                        class="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg transition-all duration-300">
                        Send Reset Link
                    </button>
                </form>
            </div>
        </div>
    </DefaultLayout>
</template>

<script>
import { useAuth } from '@/composables/useAuth';
import DefaultLayout from '@/layout/DefaultLayout.vue';
import GlobalLoader from '@/components/GlobalLoader.vue';


export default {
    name: "ForgotPassword",
    components: {
        DefaultLayout,
        GlobalLoader
    },
    data() {
        return {
            email: '',
            message: '',
            messageType: '',
            errors: {},
            isLoading: false
        };
    },
    methods: {
        async submitForgotPassword() {
            const buttons = document.querySelectorAll('button');
            buttons.forEach(button => button.disabled = true);

            setTimeout(() => {
                buttons.forEach(button => button.disabled = false);
            }, 5000);
            this.isLoading = true;
            this.message = '';
            this.errors = {};

            try {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(this.email)) {
                    this.message = 'Enter a valid email.';
                    this.messageType = 'error';
                    this.isLoading = false;
                    return;
                }

                const response = await fetch(`${this.$apiBase}/forgot-password`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({ email: this.email })
                });
                const result = await response.json();

                if (result.status) {
                    this.message = result.message || 'Password reset link has been sent to your email.';
                    this.messageType = 'success';

                } else {
                    this.message = result.message || 'Failed to send reset link.';
                    this.messageType = 'error';
                    if (result.errors) {
                        this.errors = result.errors;
                    }
                }

                setTimeout(() => {
                    this.$router.push('/login');

                }, 5000);
            } catch (error) {
                if (error.response?.data?.errors) {
                    this.errors = error.response.data.errors;
                } else {
                    this.message = error.response?.data?.message || 'An error occurred. Please try again.';
                    this.messageType = 'error';

                }
            } finally {
                this.isLoading = false;
            }
        }
    }
};
</script>
