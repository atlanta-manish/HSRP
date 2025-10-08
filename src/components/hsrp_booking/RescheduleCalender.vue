<script setup>
import { ref, reactive, defineProps, defineEmits, getCurrentInstance } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import GlobalLoader from '@/components/GlobalLoader.vue'


const { appContext } = getCurrentInstance();
const apiBase = appContext.config.globalProperties.$apiBase;

const props = defineProps({
    data: {
        type: Object,
        required: false
    },
    hsrpRequestId: {
        type: [String, Number],
        required: false
    },
    fitmentCenterId:{
        type: [String, Number],
        required: false
    },
    orderId:{
        type: [String, Number],
        required: false
    }
})


const emit = defineEmits(['submitSuccess']);

const formData = ref({
    date: '',
    slot_time: ''
});

const calendarRef = ref(null)
const holidays = ref([])
const availableSlots = ref([])
const clickedDate = ref('')
const isModalOpen = ref(false)
const selectedSlot = ref('')
const loading = ref(false)
const errors = ref([]);
const generalError = ref('');
const successMessage = ref('')

const calendarOptions = reactive({
    plugins: [dayGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    dateClick: handleDateClick,
    datesSet: onCalendarRangeChange,
    events: [],
})

function formatDate(dateStr) {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })
}

const submitAppointmentForm = async () => {
    errors.value = [];
    generalError.value = '';
    successMessage.value = '';

    try {
        const res = await fetch(`${apiBase}/set-appointment-date`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...formData.value,
                hsrp_request_id: props.hsrpRequestId,
                reschedule: true,
                order_id: props.orderId
            })
        });

        const result = await res.json();

        if (result.status) {
            // Check if there's an error inside result.data
            if (result.data?.error) {
                generalError.value = result.data.error;
                emit('rescheduleSuccess', {
                    status: false,
                    data: result.data.error
                });
            } else {
                successMessage.value = result.message || 'Appointment successfully scheduled!';
                emit('rescheduleSuccess', {
                    status: true,
                    data: successMessage.value
                });
                formData.value = {};
            }
        } else {
            generalError.value = result.message;
            if (result.errors) {
                errors.value = Object.values(result.errors);
            }
        }
    } catch (err) {
        console.error('Error submitting appointment form:', err.message);
        generalError.value = 'An error occurred while scheduling the appointment.';
    }
};


function handleDateClick(arg) {
    const selectedDate = arg.dateStr
    const event = calendarOptions.events.find(ev => ev.date === selectedDate)

    const today = new Date().toISOString().split('T')[0]
    if (selectedDate < today) {
        alert('You cannot book a past date.')
        return
    }

    if (event?.type === 'holiday' || event?.available === 0) {
        alert('This date is not available for booking.')
        return
    }

    clickedDate.value = selectedDate
    getAvailableSlots(clickedDate.value)
}

async function getAvailableSlots(date) {
    loading.value = true
    try {
        const response = await fetch(`${apiBase}/get-slots`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                reschedule: true,
                hsrp_request_id: props.hsrpRequestId,
                date,
            }),
        })

        const result = await response.json()
        loading.value = false

        if (result.status && result.data?.slots) {
            availableSlots.value = result.data.slots
            isModalOpen.value = true
        } else {
            alert(result.message || 'No available slots for this date')
        }
    } catch (error) {
        loading.value = false
        console.error('Error fetching available slots:', error)
        alert('Failed to fetch available slots.')
    }
}

async function fetchHolidayEvents(startStr, endStr) {
    try {
        const response = await fetch(`${apiBase}/get-holidays`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                hsrp_request_id: props.hsrpRequestId,
                start_date: startStr,
                end_date: endStr,
            }),
        })

        const result = await response.json()
        if (result.status && result.data?.holidays) {
            const holidayEvents = result.data.holidays.map(holiday => ({
                title: 'Holiday',
                date: holiday.date,
                type: 'holiday',
                available: 0,
                color: '#ff4d4f',
                reason: holiday.title,
            }))

            // Remove previous holiday events
            calendarOptions.events = calendarOptions.events.filter(ev => ev.type !== 'holiday')
            calendarOptions.events = [...calendarOptions.events, ...holidayEvents]
            holidays.value = result.data.holidays
        }
    } catch (error) {
        console.error('Error fetching holidays:', error)
    }
}

function closeModal() {
    isModalOpen.value = false
    selectedSlot.value = ''
}

function selectSlot(slot) {
    selectedSlot.value = slot
}

function confirmBooking() {
    console.log('Confirm button clicked'); // Debug

    const formattedDate = clickedDate.value;
    const slotTime = selectedSlot.value?.slot_time || selectedSlot.value;

    if (!formattedDate || !slotTime) {
        alert('Please select a valid slot.');
        return;
    }

    // Assign values to formData
    formData.value.date = formattedDate;
    formData.value.slot_time = slotTime;

    console.log(`Booking confirmed for ${formattedDate} at ${slotTime}`);

    submitAppointmentForm();
    closeModal();
}




function onCalendarRangeChange(info) {
    fetchHolidayEvents(info.startStr, info.endStr)
}
</script>

<template>
    <h2 class="text-2xl font-bold text-center text-gray-500">Choose Slot Date & Time</h2>
    <div class="">

        <div class="flex-1 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
            <FullCalendar :options="calendarOptions" ref="calendarRef">
                <template #eventContent="{ event }">
                    <div :class="[
                        'px-2 py-1 text-sm rounded-md shadow-sm transition',
                        event.extendedProps.type === 'holiday'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-blue-100 text-blue-800',
                    ]" :title="event.extendedProps.reason">
                        {{ event.extendedProps.reason || event.title }}
                    </div>
                </template>
            </FullCalendar>
        </div>
    </div>

    <div v-if="holidays.length > 0" class="mt-6 bg-white p-2">
        <h3 class="text-2xl font-semibold mb-6 text-gray-800">Holiday Dates</h3>
        <div class="grid md:grid-cols-2 gap-4">
            <div v-for="holiday in holidays" :key="holiday.date"
                class="flex items-center bg-gray-50 rounded-lg p-4 shadow-sm hover:shadow-md transition">
                <div class="w-16 h-16 flex flex-col justify-center items-center bg-blue-600 text-white rounded-md mr-4">
                    <span class="text-lg font-bold">
                        {{ new Date(holiday.date).getDate() }}
                    </span>
                    <span class="text-xs uppercase">
                        {{
                            new Date(holiday.date).toLocaleString('default', {
                                month: 'short',
                            })
                        }}
                    </span>
                </div>
                <div>
                    <p class="text-lg font-medium text-gray-800">
                        {{ holiday.title || 'Holiday' }}
                    </p>
                    <p class="text-sm text-gray-500">{{ formatDate(holiday.date) }}</p>
                </div>
            </div>
        </div>
    </div>

    <GlobalLoader v-if="loading" :message="'Loading available slots...'" />

    <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div class="bg-white shadow-lg p-6">
            <div class="text-center bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg mb-6">
                <h3 class="text-3xl font-bold text-white mb-2 tracking-wide drop-shadow-sm">
                    Confirm Your Booking
                </h3>
                <p class="text-lg text-white">
                    Select a time slot for
                    <span class="font-semibold text-yellow-200">{{
                        formatDate(clickedDate)
                    }}</span>
                </p>
            </div>

            <div class="grid grid-cols-3 gap-4">
                <button v-for="(slot, index) in availableSlots" :key="index" @click="selectSlot(slot)" class="w-60"
                    :class="[
                        'py-3 px-4 text-sm font-semibold text-center transition duration-300 ease-in-out',
                        selectedSlot === slot ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-800',
                    ]">
                    <p v-if="slot.slot_time">{{ slot.slot_time }}</p>
                    <p v-else class="text-center m-auto">Sorry, we do not have any slot available</p>

                </button>
            </div>

            <div class="mt-6 text-right">
                <button class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600" @click="confirmBooking">
                    Confirm Booking
                </button>
                <button class="ml-2 px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400" @click="closeModal">
                    Cancel
                </button>
            </div>
        </div>
    </div>
</template>
