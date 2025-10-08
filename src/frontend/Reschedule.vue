<template>
  <DefaultLayout>
    <div class="min-h-screen py-12 px-4">
      <div class="bg-white max-w-2xl mt-20 mx-auto p-8 rounded-2xl">
        <h2 class="text-2xl font-bold text-gray-700 mb-6">Reschedule Appointment</h2>
        <form @submit.prevent="fetchAppointment">
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Order ID</label>
            <BaseInput v-model="order_id" type="text" required />
          </div>

          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
            <BaseInput v-model="mobile" type="text" required />
          </div>
          <div class="flex justify-center">
            <BaseButton type="submit" class="flex">Fetch
              Appointment</BaseButton>
          </div>
        </form>

        <!-- Appointment Details -->
        <div v-if="appointment" class="mt-8 bg-yellow-100">
          <h3 class="text-lg font-semibold text-gray-700 p-4">Current Appointment</h3>
          <div class="p-4 rounded-lg mb-6">
            <p><strong>Date:</strong> {{ appointment.date }}</p>
            <p><strong>Time:</strong> {{ appointment.slot_time }}</p>
            <p><strong>Center:</strong> {{ appointment.fitment_center }}</p>
          </div>

        </div>
        <RescheduleCalender v-if="appointment" :hsrp-request-id="appointment.hsrp_request_id"
          :fitment-center-id="appointment.fitment_center_id" @rescheduleSuccess="handleRescheduleResponse"
          :order-id="appointment.order_id" />

        <p v-if="message" class="mt-4 text-center text-green-700 font-medium">{{ message }}</p>
      </div>
    </div>
  </DefaultLayout>
</template>


<script>
import axios from 'axios'
import DefaultLayout from '@/layout/DefaultLayout.vue'
import GlobalLoader from '@/components/GlobalLoader.vue'
import RescheduleCalender from '@/components/hsrp_booking/RescheduleCalender.vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'


export default {
  name: 'AppointmentPage',
  components: {
    DefaultLayout,
    RescheduleCalender,
    BaseInput,
    BaseButton
  },
  data() {
    return {

      order_id: '',
      mobile: '',
      newDate: '',
      newTime: '',
      loading: false,

      appointment: null,
      message: '',
    }
  },
  methods: {

    async fetchAppointment() {
      this.loading = true;
      if(this.mobile.length < 10){
        this.$toast.error('Mobile number must be 10 digits long')
        return
      }
      try {
        const { data } = await axios.post(
          `${this.$apiBase}/appointment/details`,
          {
            order_id: this.order_id,
            mobile: this.mobile,
          }
        )
        if(data.message && data.message == 'Order is already completed'){
          this.$toast.error(data.message)
          return
        }
        this.loading = false;
        this.appointment = data
      
        this.message = data.errors ?? ''
      } catch (err) {
        this.loading = false;
        this.appointment = null
        this.message = 'Appointment not found. Please check your details.'
      }
    },

   
 handleRescheduleResponse(eventData) {
    if (eventData.status) {
        this.$toast.success(eventData.data);
        this.fetchAppointment();
    } else {
        this.$toast.error(eventData.data);
    }
}

  },
}
</script>
