<template>
    <DealerLayout>
        <div class="p-6 max-w-7xl mx-auto">
            <!-- Page Header -->
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <h1 class="text-3xl font-bold text-blue-800">HSRP Inventory Management</h1>
                <div class="flex gap-2">
                    <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" @click="openAddModal">Add
                        Plate</button>
                    <button class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Export</button>
                </div>
            </div>

            <!-- Plate Type Summary Cards -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div v-for="type in plateTypes" :key="type.name"
                    class="rounded shadow p-4 bg-white flex flex-col items-center">
                    <div :class="type.iconBg + ' rounded-full p-2 mb-2'">
                        <component :is="type.icon" class="w-6 h-6 text-white" />
                    </div>
                    <div class="text-sm text-gray-500">{{ type.label }}</div>
                    <div class="text-2xl font-bold" :class="type.textColor"> {{ type.count }} </div>
                    <div v-if="type.count < 10" class="text-xs text-red-500 font-semibold mt-1">Low Stock!</div>
                </div>
            </div>

            <!-- Filters -->
            <div class="bg-gray-50 p-4 rounded mb-6 flex flex-wrap gap-4 items-end">
                <div>
                    <label class="block text-xs font-semibold mb-1">Plate Type</label>
                    <select v-model="filters.type" class="border rounded px-2 py-1">
                        <option value="">All</option>
                        <option v-for="type in uniqueTypes" :key="type" :value="type">{{ type }}</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-semibold mb-1">Status</label>
                    <select v-model="filters.status" class="border rounded px-2 py-1">
                        <option value="">All</option>
                        <option v-for="status in uniqueStatuses" :key="status" :value="status">{{ status }}</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-semibold mb-1">Location</label>
                    <select v-model="filters.location" class="border rounded px-2 py-1">
                        <option value="">All</option>
                        <option v-for="loc in uniqueLocations" :key="loc" :value="loc">{{ loc }}</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-semibold mb-1">Search (UID/Vehicle)</label>
                    <input v-model="filters.search" class="border rounded px-2 py-1" placeholder="UID or Vehicle No." />
                </div>
                <button class="bg-blue-500 text-white px-3 py-1 rounded" @click="resetFilters">Reset</button>
            </div>

            <!-- Inventory Table -->
            <div class="overflow-x-auto">
                <table class="min-w-full bg-white rounded shadow">
                    <thead>
                        <tr class="bg-blue-50 text-blue-900 text-sm">
                            <th class="px-3 py-2 text-left">Plate Type</th>
                            <th class="px-3 py-2 text-left">Size</th>
                            <th class="px-3 py-2 text-left">Material</th>
                            <th class="px-3 py-2 text-left">UID/Serial</th>
                            <th class="px-3 py-2 text-left">Vehicle No.</th>
                            <th class="px-3 py-2 text-left">Status</th>
                            <th class="px-3 py-2 text-left">Location</th>
                            <th class="px-3 py-2 text-left">Date Added</th>
                            <th class="px-3 py-2 text-left">Features</th>
                            <th class="px-3 py-2 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="plate in filteredPlates" :key="plate.uid" class="border-b hover:bg-blue-50">
                            <td class="px-3 py-2">{{ plate.type }}</td>
                            <td class="px-3 py-2">{{ plate.size }}</td>
                            <td class="px-3 py-2">{{ plate.material }}</td>
                            <td class="px-3 py-2 font-mono">{{ plate.uid }}</td>
                            <td class="px-3 py-2">{{ plate.vehicleNumber || '-' }}</td>
                            <td class="px-3 py-2">
                                <span :class="statusClass(plate.status)">
                                    {{ plate.status }}
                                </span>
                            </td>
                            <td class="px-3 py-2">{{ plate.location }}</td>
                            <td class="px-3 py-2">{{ plate.dateAdded }}</td>
                            <td class="px-3 py-2 text-xs">
                                <span v-for="f in plate.features" :key="f"
                                    class="inline-block bg-gray-200 rounded px-2 py-0.5 mr-1 mb-1">{{ f }}</span>
                            </td>
                            <td class="px-3 py-2">
                                <button class="text-blue-600 hover:underline mr-2"
                                    @click="viewPlate(plate)">View</button>
                                <button class="text-green-600 hover:underline mr-2"
                                    @click="editPlate(plate)">Edit</button>
                                <button class="text-yellow-600 hover:underline mr-2"
                                    @click="movePlate(plate)">Move</button>
                                <button v-if="plate.status !== 'Damaged'" class="text-red-600 hover:underline"
                                    @click="markDamaged(plate)">Mark Damaged</button>
                            </td>
                        </tr>
                        <tr v-if="filteredPlates.length === 0">
                            <td colspan="10" class="text-center text-gray-400 py-8">No plates found for the selected
                                filters.</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Add/Edit/Move/Mark Damaged modals would go here -->
        </div>
    </DealerLayout>
</template>

<script setup>
import DealerLayout from '@/layout/DealerLayout.vue'
import { ref, computed } from 'vue'
// Demo icons (replace with your icon library or SVGs)
const CarIcon = { template: '<svg fill="currentColor" viewBox="0 0 20 20"><circle cx="6" cy="15" r="2"/><circle cx="14" cy="15" r="2"/><rect x="2" y="7" width="16" height="5" rx="2"/></svg>' }
const BikeIcon = { template: '<svg fill="currentColor" viewBox="0 0 20 20"><circle cx="5" cy="15" r="2"/><circle cx="15" cy="15" r="2"/><rect x="7" y="9" width="6" height="2" rx="1"/></svg>' }
const TruckIcon = { template: '<svg fill="currentColor" viewBox="0 0 20 20"><rect x="2" y="8" width="12" height="6" rx="2"/><rect x="14" y="10" width="4" height="4" rx="1"/><circle cx="6" cy="16" r="2"/><circle cx="16" cy="16" r="2"/></svg>' }
const TempIcon = { template: '<svg fill="currentColor" viewBox="0 0 20 20"><rect x="4" y="8" width="12" height="4" rx="2"/><rect x="6" y="12" width="8" height="2" rx="1"/></svg>' }

// Demo data
const plates = ref([
    {
        type: 'Car',
        size: '520mm x 110mm',
        material: 'Aluminum',
        uid: 'CAR123456',
        vehicleNumber: 'DL01AB1234',
        status: 'In Stock',
        location: 'Shelf A1',
        dateAdded: '2025-04-29',
        features: ['Hologram', 'Snap Lock', 'Laser Code'],
    },
    {
        type: 'Bike',
        size: '285mm x 45mm',
        material: 'Aluminum',
        uid: 'BIKE987654',
        vehicleNumber: 'DL05XY7890',
        status: 'Assigned',
        location: 'Shelf B3',
        dateAdded: '2025-04-28',
        features: ['Snap Lock', 'Laser Code'],
    },
    {
        type: 'Commercial',
        size: '340mm x 200mm',
        material: 'Aluminum',
        uid: 'COMM456789',
        vehicleNumber: 'HR55CC1234',
        status: 'In Transit',
        location: 'Warehouse 2',
        dateAdded: '2025-04-27',
        features: ['Hologram', 'Barcode'],
    },
    {
        type: 'Temporary',
        size: '200mm x 100mm',
        material: 'PVC',
        uid: 'TEMP654321',
        vehicleNumber: '',
        status: 'In Stock',
        location: 'Shelf C2',
        dateAdded: '2025-04-25',
        features: ['Printed QR', 'Expiry Date'],
    },
    {
        type: 'Car',
        size: '520mm x 110mm',
        material: 'Aluminum',
        uid: 'CAR223344',
        vehicleNumber: '',
        status: 'Damaged',
        location: 'Shelf D1',
        dateAdded: '2025-04-22',
        features: ['Hologram'],
    },
    // ...more
])

const plateTypes = computed(() => [
    {
        name: 'Car',
        label: 'Car Plates',
        count: plates.value.filter(p => p.type === 'Car' && p.status !== 'Damaged').length,
        icon: CarIcon,
        iconBg: 'bg-blue-500',
        textColor: 'text-blue-700',
    },
    {
        name: 'Bike',
        label: 'Bike Plates',
        count: plates.value.filter(p => p.type === 'Bike' && p.status !== 'Damaged').length,
        icon: BikeIcon,
        iconBg: 'bg-green-500',
        textColor: 'text-green-700',
    },
    {
        name: 'Commercial',
        label: 'Commercial Plates',
        count: plates.value.filter(p => p.type === 'Commercial' && p.status !== 'Damaged').length,
        icon: TruckIcon,
        iconBg: 'bg-yellow-500',
        textColor: 'text-yellow-700',
    },
    {
        name: 'Temporary',
        label: 'Temporary Plates',
        count: plates.value.filter(p => p.type === 'Temporary' && p.status !== 'Damaged').length,
        icon: TempIcon,
        iconBg: 'bg-red-500',
        textColor: 'text-red-700',
    },
])

const filters = ref({
    type: '',
    status: '',
    location: '',
    search: '',
})

const uniqueTypes = computed(() => [...new Set(plates.value.map(p => p.type))])
const uniqueStatuses = computed(() => [...new Set(plates.value.map(p => p.status))])
const uniqueLocations = computed(() => [...new Set(plates.value.map(p => p.location))])

const filteredPlates = computed(() => {
    return plates.value.filter(plate => {
        return (
            (!filters.value.type || plate.type === filters.value.type) &&
            (!filters.value.status || plate.status === filters.value.status) &&
            (!filters.value.location || plate.location === filters.value.location) &&
            (!filters.value.search ||
                plate.uid.toLowerCase().includes(filters.value.search.toLowerCase()) ||
                (plate.vehicleNumber && plate.vehicleNumber.toLowerCase().includes(filters.value.search.toLowerCase()))
            )
        )
    })
})

function statusClass(status) {
    switch (status) {
        case 'In Stock': return 'text-green-700 font-semibold'
        case 'Assigned': return 'text-blue-700 font-semibold'
        case 'In Transit': return 'text-yellow-700 font-semibold'
        case 'Damaged': return 'text-red-700 font-semibold'
        default: return 'text-gray-700'
    }
}

function resetFilters() {
    filters.value = { type: '', status: '', location: '', search: '' }
}

// Actions (stub functions)
function openAddModal() { alert('Open Add Plate Modal') }
function viewPlate(plate) { alert('Viewing plate: ' + plate.uid) }
function editPlate(plate) { alert('Editing plate: ' + plate.uid) }
function movePlate(plate) { alert('Moving plate: ' + plate.uid) }
function markDamaged(plate) { alert('Marking as damaged: ' + plate.uid) }
</script>
