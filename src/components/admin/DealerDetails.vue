<script>
import ReusableModal from '../ReusableModal.vue';
export default {
    name: 'MemberList',
    components: { AdminLayout, Pagination, ExportButtons, ReusableModal, EyeIcon, PencilSquareIcon, },
  
};

</script>

<template>
<ReusableModal :show="showDetailsModal" title="" @close="closeDetailsModal">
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
            <span class="w-32 font-semibold text-gray-700">Role:</span>
            <span class="capitalize px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs font-semibold">{{
                detailsTarget.role }}</span>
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

    <!-- Dealer Details -->
    <div class="space-y-3 mb-4 mt-4">
        <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Company:</span>
            <span class="text-gray-800">{{ detailsTarget.dealer_detail.company }}</span>
        </div>
        <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Establishment Year:</span>
            <span class="text-gray-800">{{ detailsTarget.dealer_detail.estd }}</span>
        </div>
        <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Address:</span>
            <span class="text-gray-800">{{ detailsTarget.dealer_detail.address }}</span>
        </div>
        <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Business Type:</span>
            <span class="text-gray-800">{{ detailsTarget.dealer_detail.business_type }}</span>
        </div>
        <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Employee Number:</span>
            <span class="text-gray-800">{{ detailsTarget.dealer_detail.employee_no }}</span>
        </div>
        <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">GSTIN:</span>
            <span class="text-gray-800">{{ detailsTarget.dealer_detail.gstin }}</span>
        </div>
        <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Owner:</span>
            <span class="text-gray-800">{{ detailsTarget.dealer_detail.owner }}</span>
        </div>
        <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Alternate Phone:</span>
            <span class="text-gray-800">{{ detailsTarget.dealer_detail.alt_phone }}</span>
        </div>
        <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Official Phone:</span>
            <span class="text-gray-800">{{ detailsTarget.dealer_detail.official_phone }}</span>
        </div>
        <div class="flex items-center">
            <span class="w-32 font-semibold text-gray-700">Website:</span>
            <span class="text-gray-800">{{ detailsTarget.dealer_detail.website || 'N/A' }}</span>
        </div>
    </div>

    <template #footer>
        <button
            class="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            @click="closeDetailsModal">
            Close
        </button>
    </template>
</ReusableModal>

</template>