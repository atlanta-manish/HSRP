<template>

    <GlobalLoader v-if="isLoading" message="Loading ..." />

    <div class="min-h-screen bg-gray-100">
        <div class="max-w-5xl mx-auto space-y-8">

            <!-- Header -->
            <div class="bg-gray-800 py-6 text-center">
                <h2 class="text-3xl text-gray-400 font-extrabold  tracking-tight drop-shadow">
                    HSRP SKU Inventory
                </h2>
            </div>

            <!-- Header -->
            <div class="p-3 flex items-center justify-between mb-8">

                <button @click="toggleForm"
                    class="flex items-center gap-2 bg-green-600 text-white px-2 py-2 shadow hover:bg-green-700 transition font-semibold">
                    <svg v-if="!showForm" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    {{ showForm ? 'Back to List' : 'Add New SKU' }}
                </button>
            </div>

            <transition name="fade" mode="out-in">
                <!-- Form Section -->
                <div v-if="showForm" key="form" class="bg-white/90  p-8 max-w-3xl mx-auto animate-fade-in">
                    <form @submit.prevent="submitForm" class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1">SKU Code</label>
                            <input v-model="form.sku_code" type="text"
                                class="w-full border-2 border-gray-200 focus:border-gray-500 p-3 rounded-lg transition"
                                placeholder="e.g., PLT-001" />
                            <p v-if="errors.sku_code" class="text-red-500 text-xs mt-1">{{ errors.sku_code[0] }}</p>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1">Plate Type</label>
                            <select v-model="form.plate_type"
                                class="w-full border-2 border-gray-200 focus:border-gray-500 p-3 rounded-lg transition">
                                <option disabled value="">-- Select Plate Type --</option>
                                <option value="plate">Plate</option>
                                <option value="color_sticker">Color Sticker</option>
                            </select>
                            <p v-if="errors.plate_type" class="text-red-500 text-xs mt-1">{{ errors.plate_type[0] }}</p>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1">Vehicle Type</label>
                            <select v-model="form.vehicle_type"
                                class="w-full border-2 border-gray-200 focus:border-gray-500 p-3 rounded-lg transition">
                                <option disabled value="">-- Select Vehicle Type --</option>
                                <option>2W</option>
                                <option>3W</option>
                                <option>4W</option>
                            </select>
                            <p v-if="errors.vehicle_type" class="text-red-500 text-xs mt-1">{{ errors.vehicle_type[0] }}
                            </p>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1">Fuel Type</label>
                            <select v-model="form.fuel_type"
                                class="w-full border-2 border-gray-200 focus:border-gray-500 p-3 rounded-lg transition">
                                <option disabled value="">-- Select Fuel Type --</option>
                                <option value="petrol">Petrol</option>
                                <option value="diesel">Diesel</option>
                                <option value="cng">CNG</option>
                                <option value="electric">Electric</option>
                            </select>
                            <p v-if="errors.fuel_type" class="text-red-500 text-xs mt-1">{{ errors.fuel_type[0] }}</p>
                        </div>

                        <div v-if="form.plate_type !== 'color_sticker'">
                            <label class="block font-semibold text-gray-700 mb-1">Color</label>
                            <select v-model="form.color"
                                class="w-full border-2 border-gray-200 focus:border-gray-500 p-3 rounded-lg transition">
                                <option disabled value="">-- Select Color --</option>
                                <option value="white">White</option>
                                <option value="yellow">Yellow</option>
                                <option value="green">Green</option>
                                <option value="black">Black</option>
                            </select>
                            <p v-if="errors.color" class="text-red-500 text-xs mt-1">{{ errors.color[0] }}</p>
                        </div>

                        <div v-if="form.plate_type !== 'color_sticker'">
                            <label class="block font-semibold text-gray-700 mb-1">Material</label>
                            <select v-model="form.material"
                                class="w-full border-2 border-gray-200 focus:border-gray-500 p-3 rounded-lg transition">
                                <option disabled value="">-- Select Material --</option>
                                <option>Aluminium</option>
                                <option>Steel</option>
                                <option>ABS</option>
                            </select>
                            <p v-if="errors.material" class="text-red-500 text-xs mt-1">{{ errors.material[0] }}</p>
                        </div>

                        <div v-if="form.plate_type !== 'color_sticker'">
                            <label class="block font-semibold text-gray-700 mb-1">Size</label>
                            <select v-model="form.size"
                                class="w-full border-2 border-gray-200 focus:border-gray-500 p-3 rounded-lg transition">
                                <option disabled value="">-- Select Size --</option>
                                <option>340x200</option>
                                <option>500x120</option>
                                <option>200x100</option>
                                <option>440x220</option>
                                <option>520x120</option>
                            </select>
                            <p v-if="errors.size" class="text-red-500 text-xs mt-1">{{ errors.size[0] }}</p>
                        </div>

                        <div class="md:col-span-2">
                            <label class="block font-semibold text-gray-700 mb-1">Description</label>
                            <input v-model="form.description" type="text"
                                class="w-full border-2 border-gray-200 focus:border-gray-500 p-3 rounded-lg transition"
                                placeholder="Optional description" />
                            <p v-if="errors.description" class="text-red-500 text-xs mt-1">{{ errors.description[0] }}
                            </p>
                        </div>

                        <div class="md:col-span-2 flex justify-end mt-4">
                            <button type="submit"
                                class="flex items-center gap-2 bg-green-600 text-white px-2 py-2 shadow hover:bg-green-700 transition font-semibold">
                                <svg v-if="!form.id" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                                </svg>
                                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                {{ form.id ? 'Update SKU' : 'Save SKU' }}
                            </button>
                        </div>
                    </form>
                </div>

                <!-- Table Section -->
                <div v-else key="table"
                    class="overflow-x-auto max-w-screen-xl mx-auto bg-white/90 overflow-x-auto animate-fade-in">
                    <table class="min-w-full border-collapse text-gray-800">
                        <thead class="bg-indigo-100 sticky top-0 z-10">
                            <tr>
                                <th class="p-4 font-semibold">SKU Code</th>
                                <th class="p-4 font-semibold">Plate</th>
                                <th class="p-4 font-semibold">Vehicle</th>
                                <th class="p-4 font-semibold">Fuel</th>
                                <th class="p-4 font-semibold">Color</th>
                                <th class="p-4 font-semibold">Material</th>
                                <th class="p-4 font-semibold">Size</th>
                                <th class="p-4 font-semibold">Description</th>
                                <th class="p-4 font-semibold text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="sku in skuList" :key="sku.id"
                                class="border-t hover:bg-indigo-50 transition-colors even:bg-indigo-50/30">
                                <td class="p-4 font-mono font-medium">{{ sku.sku_code }}</td>
                                <td class="p-4">
                                    <span
                                        class="inline-block px-2 py-1 rounded bg-indigo-50 text-gray-700 text-xs font-semibold">
                                        {{ sku.plate_type }}
                                    </span>
                                </td>
                                <td class="p-4">
                                    <span
                                        class="inline-block px-2 py-1 rounded bg-green-50 text-green-700 text-xs font-semibold">
                                        {{ sku.vehicle_type }}
                                    </span>
                                </td>
                                <td class="p-4">
                                    <span
                                        class="inline-block px-2 py-1 rounded bg-yellow-50 text-yellow-700 text-xs font-semibold">
                                        {{ sku.fuel_type }}
                                    </span>
                                </td>
                                <td class="p-4">
                                    <span :class="{
                                        'bg-white text-gray-700': sku.color === 'White',
                                        'bg-yellow-100 text-yellow-800': sku.color === 'Yellow',
                                        'bg-green-100 text-green-800': sku.color === 'Green',
                                        'bg-black text-white': sku.color === 'Black',
                                    }" class="inline-block px-2 py-1 rounded text-xs font-semibold" v-if="sku.color">
                                        {{ sku.color }}
                                    </span>
                                    <span v-else>N/A</span>
                                </td>
                                <td class="p-4">{{ sku.material || 'N/A' }}</td>
                                <td class="p-4">{{ sku.size || 'N/A' }}</td>
                                <td class="p-4">{{ sku.description || 'N/A' }}</td>
                                <td class="p-4 text-center space-x-2">
                                    <button @click="editSku(sku)"
                                        class="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2"
                                            viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                d="M15.232 5.232l3.536 3.536M9 13l6-6 3 3-6 6H9v-3z" />
                                        </svg>
                                        Edit
                                    </button>
                                    <button @click="deleteSku(sku.id)"
                                        class="inline-flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 rounded hover:bg-red-100 transition">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2"
                                            viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <p v-if="skuList.length === 0" class="text-center py-8 text-gray-400 text-lg">No SKUs found.</p>
                </div>
            </transition>
        </div>
    </div>
</template>


<script>
import { useFetchData } from '@/composables/useFetchData';


export default {
    name: 'PlateSku',
    data() {
        return {
            skuList: [],
            form: {
                id: null,
                sku_code: '',
                plate_type: '',
                vehicle_type: '',
                fuel_type: '',
                color: '',
                material: '',
                size: '',
                description: '',
            },
            errors: {},
            showForm: false,
        };
    },
    created() {
        this.fetchSkus();
    },
    methods: {
        async fetchSkus() {
            const { data, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/plate-sku`);
            await fetchData({ method: 'POST' });
            this.skuList = data.value?.data || [];
        },
        toggleForm() {
            this.showForm = !this.showForm;
            if (!this.showForm) this.resetForm();
        },
        async submitForm() {
            this.errors = {};
            const isUpdate = !!this.form.id;
            const url = isUpdate
                ? `${this.$apiBase}/factory/inventory/plate-sku-update/${this.form.id}`
                : `${this.$apiBase}/factory/inventory/plate-sku-save`;

            const { data, fetchData } = useFetchData(url);
            await fetchData({
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: this.form,
            });

            if (data.value?.status) {
                this.$toast.success(data.value.message);
                this.fetchSkus();
                this.resetForm();
                this.showForm = false;
            } else {
                this.errors = data.value?.error || {};
                this.$toast.error(data.value.message || 'Error occurred');
            }
        },
        editSku(sku) {
            this.form = { ...sku };
            this.showForm = true;
        },
        async deleteSku(id) {
            if (!confirm('Delete this SKU?')) return;

            const { data, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/plate/delete/${id}`);
            await fetchData({ method: 'POST' });

            if (data.value?.status) {
                this.$toast.success('Deleted');
                this.fetchSkus();
            } else {
                this.$toast.error(data.value.message || 'Delete failed');
            }
        },
        resetForm() {
            this.form = {
                id: null,
                sku_code: '',
                plate_type: '',
                vehicle_type: '',
                fuel_type: '',
                color: '',
                material: '',
                size: '',
                description: '',
            };
            this.errors = {};
        },
    },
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
