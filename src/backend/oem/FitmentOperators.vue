<template>
    <OemLayout>
        <div class="mx-auto bg-white rounded-xl shadow p-6">
            <h2 class="text-2xl font-bold mb-4 text-gray-700">OEM Fitment Operator List</h2>
            <button class="ml-2 px-2 py-2 rounded-full font-bold bg-green-500 text-white text-xs hover:bg-green-600"
                @click="openRegistrationModal()">
                Add Fitment Operator
            </button>

            <div class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm">
                <input v-model="filters.search" type="text" placeholder="Search by name or phone"
                    class="border border-gray-300 rounded-md px-4 py-2 w-64 focus:ring-blue-500" />
                <input v-model="filters.from" type="date"
                    class="border border-gray-300 rounded-md px-4 py-2 w-40 focus:ring-blue-500" />
                <input v-model="filters.to" type="date"
                    class="border border-gray-300 rounded-md px-4 py-2 w-40 focus:ring-blue-500" />

                <select v-model="filters.status"
                    class="border border-gray-300 rounded-md px-4 py-2 w-44 focus:ring-blue-500">
                    <option value="">Select Status</option>
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                    <option value="rejected">Rejected</option>
                </select>

                <button class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
                    @click="fetchMembers(1)">
                    Search
                </button>
                <button class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
                    @click="resetFilters">
                    Reset
                </button>

                <ExportButtons :data="exportData" :columns="exportColumns" fileName="oem-fitment-operators" />
            </div>

            <div class="overflow-x-auto rounded-xl">
                <table class="min-w-full table-auto border">
                    <thead class="bg-blue-50">
                        <tr>
                            <th class="px-4 py-2 border text-center">ID</th>
                            <th class="px-4 py-2 border text-center">Name</th>
                            <th class="px-4 py-2 border text-center">Phone</th>
                            <th class="px-4 py-2 border text-center">Email</th>
                            <th class="px-4 py-2 border text-center">Role</th>
                            <th class="px-4 py-2 border text-center">Registered</th>
                            <th class="px-4 py-2 border text-center">Status</th>
                            <th class="px-4 py-2 border text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(member, idx) in members" :key="member.id">
                            <td class="px-4 py-2 border text-center">{{ member.user_code }}</td>
                            <td class="px-4 py-2 border text-center">{{ member.name }}</td>
                            <td class="px-4 py-2 border text-center">{{ member.phone }}</td>
                            <td class="px-4 py-2 border text-center">{{ member.email }}</td>
                            <td class="px-4 py-2 border text-center">{{ $capitalize(member.role) }}</td>
                            <td class="px-4 py-2 border text-center">{{ formatDate(member.created_at) }}</td>
                            <td class="px-4 py-2 border text-center">
                                <span
                                    :class="{ 'text-green-600 font-semibold': member.status === 'active', 'text-red-600 font-semibold': member.status !== 'active' }">
                                    {{ $capitalize(member.status) }}
                                </span>
                            </td>
                            <td class="px-4 py-2 border text-center">
                                <button
                                    class="text-green-600 hover:underline mr-2 px-2 py-2 rounded-full hover:bg-gray-100"
                                    @click="openDetailsModal(member)">
                                    <EyeIcon class="w-5 h-5" />
                                </button>
                            </td>
                        </tr>
                        <tr v-if="members.length === 0">
                            <td colspan="7" class="text-center text-gray-500 py-4">No operators found.</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <Pagination :currentPage="pagination.current_page" :lastPage="pagination.last_page"
                @change-page="goToPage" />

            <!-- Custom Registration Modal -->
            <transition name="fade">
                <div v-if="showRegistrationModal"
                class="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
                    <div class="relative bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto animate-fade-in">
                        <!-- Close Button -->
                        <button class="absolute top-4 right-4 text-gray-400 hover:text-blue-600 transition"
                            @click="closeRegistrationModal" aria-label="Close" title="Close">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div class="mx-auto p-0 rounded-2xl mt-4">
                            <h1 class="text-xl font-bold text-gray-700 tracking-wide">Fitment Operator Registration</h1>
                            <!-- General Error Display -->
                            <div v-if="errors.general"
                                class="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded relative mb-4 mt-6">
                                <ul>
                                    <li v-for="(err, idx) in errors.general" :key="idx">{{ err }}</li>
                                </ul>
                            </div>

                            <!-- Registration Form -->
                            <form @submit.prevent="handleSubmit" class="space-y-4 px-2 sm:px-4 pb-6 pt-3 text-sm"
                                autocomplete="off">
                                <!-- Name Field -->
                                <div>
                                    <label for="name" class="block font-medium text-blue-900">Full Name</label>
                                    <input type="text" id="name" v-model="form.name" placeholder="Operator's full name"
                                        class="mt-1 w-full px-2 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-sm"
                                        :class="{ 'border-red-500': errors.name }" :aria-invalid="!!errors.name"
                                        :aria-describedby="errors.name ? 'name-error' : null" />
                                    <div v-if="errors.name?.[0]" id="name-error" class="text-red-500 text-xs mt-0.5">
                                        {{ errors.name[0] }}
                                    </div>
                                </div>

                                <!-- Email Field -->
                                <div>
                                    <label for="email" class="block font-medium text-blue-900">Email</label>
                                    <input type="email" id="email" v-model="form.email" placeholder="Operator's email"
                                        class="mt-1 w-full px-2 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-sm"
                                        :class="{ 'border-red-500': errors.email }" :aria-invalid="!!errors.email"
                                        :aria-describedby="errors.email ? 'email-error' : null" />
                                    <div v-if="errors.email?.[0]" id="email-error" class="text-red-500 text-xs mt-0.5">
                                        {{ errors.email[0] }}
                                    </div>
                                </div>

                                <!-- Phone Field -->
                                <div>
                                    <label for="phone" class="block font-medium text-blue-900">Phone</label>
                                    <input type="tel" id="phone" v-model="form.phone" placeholder="Phone number"
                                        class="mt-1 w-full px-2 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-sm"
                                        :class="{ 'border-red-500': errors.phone }" :aria-invalid="!!errors.phone"
                                        :aria-describedby="errors.phone ? 'phone-error' : null" />
                                    <div v-if="errors.phone?.[0]" id="phone-error" class="text-red-500 text-xs mt-0.5">
                                        {{ errors.phone[0] }}
                                    </div>
                                </div>

                                <!-- Password Field -->
                                <div>
                                    <label for="password" class="block font-medium text-blue-900">Password</label>
                                    <input type="password" id="password" v-model="form.password"
                                        placeholder="Enter a password"
                                        class="mt-1 w-full px-2 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-sm"
                                        :class="{ 'border-red-500': errors.password }" :aria-invalid="!!errors.password"
                                        :aria-describedby="errors.password ? 'password-error' : null" />
                                    <div v-if="errors.password?.[0]" id="password-error"
                                        class="text-red-500 text-xs mt-0.5">
                                        {{ errors.password[0] }}
                                    </div>
                                </div>

                                <!-- Confirm Password Field -->
                                <div>
                                    <label for="password_confirmation" class="block font-medium text-blue-900">Confirm
                                        Password</label>
                                    <input type="password" id="password_confirmation"
                                        v-model="form.password_confirmation" placeholder="Confirm password"
                                        class="mt-1 w-full px-2 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-sm"
                                        :class="{ 'border-red-500': errors.password_confirmation }"
                                        :aria-invalid="!!errors.password_confirmation"
                                        :aria-describedby="errors.password_confirmation ? 'password-confirmation-error' : null" />
                                    <div v-if="errors.password_confirmation?.[0]" id="password-confirmation-error"
                                        class="text-red-500 text-xs mt-0.5">
                                        {{ errors.password_confirmation[0] }}
                                    </div>
                                </div>

                                <!-- User Type Dropdown -->
                                <div>
                                    <label for="user_type" class="block font-medium text-blue-900">User Type</label>
                                    <select id="user_type" v-model="form.user_type"
                                        class="mt-1 w-full px-2 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-sm">
                                        <option value="" disabled>Choose User Type</option>
                                        <option value="Dealer">Dealer</option>
                                        <option value="RFC">RFC</option>
                                    </select>
                                    <div v-if="errors.user_type?.[0]" class="text-red-500 text-xs mt-0.5">
                                        {{ errors.user_type[0] }}
                                    </div>
                                </div>

                                <!-- Submit Button -->
                                <div class="pt-2">
                                    <button type="submit"
                                        class="w-full bg-blue-700 text-white py-1.5 px-3 rounded hover:bg-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-500 flex items-center justify-center text-sm font-medium shadow"
                                        :disabled="isSubmitting">
                                        <span v-if="isSubmitting" class="flex items-center">
                                            <svg class="animate-spin h-4 w-4 mr-1 text-white"
                                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
                                                    stroke-width="4"></circle>
                                                <path class="opacity-75" fill="currentColor"
                                                    d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0z">
                                                </path>
                                            </svg>
                                            Registering...
                                        </span>
                                        <span v-else>Register Operator</span>
                                    </button>
                                </div>
                            </form>


                            <!-- Success Message -->
                            <div v-if="registrationSuccess"
                                class="mt-6 text-green-600 text-lg font-semibold flex items-center justify-center">
                                <svg class="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M5 13l4 4L19 7"></path>
                                </svg>
                                Registration successful!
                                <button @click="resetForm" class="ml-3 text-blue-600 underline font-normal">Register
                                    another
                                    operator</button>
                            </div>
                        </div>
                    </div>
                </div>
            </transition>

            <!-- Custom Details Modal -->
            <transition name="fade">
                <div v-if="showDetailsModal"
                    class="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div class="relative bg-white rounded-2xl shadow-2xl p-8 w-full max-w-3xl animate-fade-in">
                        <!-- Close Button -->
                        <button class="absolute top-4 right-4 text-gray-400 hover:text-blue-600 transition"
                            @click="closeDetailsModal" aria-label="Close" title="Close">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div class="flex flex-col items-center mb-6">
                            <div
                                class="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-600 shadow">
                                {{ detailsTarget.name ? detailsTarget.name.charAt(0) : '?' }}
                            </div>
                            <h3 class="text-2xl font-bold mt-4 text-gray-800">{{ detailsTarget.name }}</h3>
                            <div class="text-sm text-gray-500">{{ detailsTarget.email }}</div>
                        </div>

                        <div class="space-y-3 mb-4">
                            <div class="flex items-center">
                                <span class="w-32 font-semibold text-gray-700">Phone:</span>
                                <span class="text-gray-800">{{ detailsTarget.phone }}</span>
                            </div>

                            <div class="flex items-center">
                                <span class="w-32 font-semibold text-gray-700">Status:</span>
                                <span :class="{
                                    'bg-green-50 text-green-700': detailsTarget.status === 'active',
                                    'bg-yellow-50 text-yellow-700': detailsTarget.status === 'pending',
                                    'bg-red-50 text-red-700': ['inactive', 'suspended', 'rejected'].includes(detailsTarget.status),
                                }" class="px-2 py-1 rounded text-xs font-semibold capitalize">
                                    {{ detailsTarget.status }}
                                </span>
                            </div>
                            <div class="flex items-center">
                                <span class="w-32 font-semibold text-gray-700">Registered:</span>
                                <span class="text-gray-800">{{ formatDate(detailsTarget.created_at) }}</span>
                            </div>
                        </div>

                        <div class="flex justify-end mt-6">
                            <button
                                class="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                                @click="closeDetailsModal">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </transition>
        </div>
    </OemLayout>
</template>

<script>
import OemLayout from '@/layout/OemLayout.vue';
import Pagination from '@/components/Pagination.vue';
import ExportButtons from '@/components/admin/ExportButtons.vue';
import { useFetchData } from '@/composables/useFetchData';
import { EyeIcon } from '@heroicons/vue/24/outline';

export default {
    name: 'OemFitmentOperators',
    components: { OemLayout, Pagination, ExportButtons, EyeIcon },
    data() {
        return {
            form: {
                name: '',
                email: '',
                phone: '',
                password: '',
                password_confirmation: '',
                user_type: '',
            },
            errors: {},
            isSubmitting: false,
            registrationSuccess: false,
            showRegistrationModal: false,
            showDetailsModal: false,
            detailsTarget: {},
            members: [],
            filters: {
                search: '',
                from: '',
                to: '',
                status: '',
            },
            pagination: {
                current_page: 1,
                last_page: 1,
                per_page: 10,
                total: 0,
            },
        };
    },
    created() {
        this.fetchMembers(1);
    },
    methods: {
        openRegistrationModal() {
            this.showRegistrationModal = true;
            this.clearErrors();
        },

        closeRegistrationModal() {
            this.showRegistrationModal = false;
            this.resetForm();
        },

        openDetailsModal(member) {
            this.detailsTarget = { ...member };
            this.showDetailsModal = true;
        },

        closeDetailsModal() {
            this.showDetailsModal = false;
            this.detailsTarget = {};
        },

        async handleSubmit() {
            this.clearErrors();
            this.isSubmitting = true;

            try {
                const { data, fetchData } = useFetchData(`${this.$apiBase}/oem/fitment-operator-registration`);

                await fetchData({
                    method: 'POST',
                    body: this.form,
                });

                if (data.value.status === true) {
                    this.registrationSuccess = true;
                    this.$toast.success(`Registraion Successful`)
                    this.fetchMembers(1);
                    setTimeout(() => {
                        this.closeRegistrationModal();
                    }, 2000);
                }
            } catch (error) {
                this.$toast.error(`Registraion Failed`)
                if (error.response && error.response.status === 422) {
                    this.errors = error.response.data.errors || {};
                } else {
                    this.errors.general = [error.response?.data?.message || 'An error occurred. Please try again.'];
                }
            } finally {
                this.isSubmitting = false;
            }
        },

        resetForm() {
            this.form = {
                name: '',
                email: '',
                phone: '',
                password: '',
                password_confirmation: '',
            };
            this.registrationSuccess = false;
            this.clearErrors();
        },

        clearErrors() {
            this.errors = {};
        },

        async fetchMembers(page = 1) {
            let params = [];
            if (this.filters.search) params.push(`search=${encodeURIComponent(this.filters.search)}`);
            if (this.filters.from) params.push(`from=${this.filters.from}`);
            if (this.filters.to) params.push(`to=${this.filters.to}`);
            if (this.filters.status) params.push(`status=${this.filters.status}`);
            params.push(`page=${page}`);
            params.push(`per_page=${this.pagination.per_page}`);

            const query = params.length ? `?${params.join('&')}` : '';
            const { data, fetchData } = useFetchData(`${this.$apiBase}/oem/fitment-operators${query}`);
            await fetchData();


            console.log(data.value, 'data.value');

            if (data.value.status && data.value.data) {
                const pageData = data.value.data;
                console.log(pageData, 'pageData');

                this.members = pageData.data;

                this.pagination = {
                    current_page: pageData.current_page,
                    last_page: pageData.last_page,
                    per_page: pageData.per_page,
                    total: pageData.total,
                };
            }
            else {
                this.members = [];
            }
        },
        goToPage(page) {
            if (page >= 1 && page <= this.pagination.last_page) {
                this.fetchMembers(page);
            }
        },
        resetFilters() {
            this.filters = {
                search: '',
                from: '',
                to: '',
                status: '',
            };
            this.fetchMembers(1);
        },
        formatDate(dateStr) {
            return new Date(dateStr).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            });
        },
    },
    computed: {
        exportColumns() {
            return [
                { label: '#', key: 'index' },
                { label: 'Name', key: 'name' },
                { label: 'Phone', key: 'phone' },
                { label: 'Email', key: 'email' },
                { label: 'Registered', key: 'registered' },
                { label: 'Status', key: 'status' },
            ];
        },
        exportData() {
            if (!Array.isArray(this.members)) return [];
            return this.members.map((m, i) => ({
                index: (this.pagination.current_page - 1) * this.pagination.per_page + i + 1,
                name: m.name,
                phone: m.phone,
                email: m.email,
                registered: this.formatDate(m.created_at),
                status: m.status,
            }));
        }

    },
};
</script>

<style scoped></style>