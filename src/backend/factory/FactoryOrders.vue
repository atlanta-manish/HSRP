<template>
  <FactoryLayout>
    <div class="w-lg mx-auto bg-white rounded-xl shadow p-6">
      <h2 class="text-2xl font-bold mb-6 text-gray-700">HSRP Printing Requests</h2>

      <!-- Filters -->
      <div class="flex flex-wrap items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow-sm">
        <input v-model="filters.search" type="text" placeholder="Search by Reg. No, Chassis, Owner, Phone, Email"
          class="border border-gray-300 rounded-md px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
        <input v-model="filters.from" type="date" class="border border-gray-300 rounded-md px-4 py-2 w-40" />
        <input v-model="filters.to" type="date" class="border border-gray-300 rounded-md px-4 py-2 w-40" />
        <select v-model="filters.vehicleCategory" class="border border-gray-300 rounded-md px-4 py-2 w-44">
          <option value="">All Vehicle Category</option>
          <option value="Car">Car</option>
          <option value="Bike">Bike</option>
          <option value="Truck">Truck</option>
          <option value="Bus">Bus</option>
        </select>
        <select v-model="filters.status" class="border border-gray-300 rounded-md px-4 py-2 w-44">
          <option value="">All Statuses</option>
          <option value="Registration">Registration</option>
          <option value="OTP Verified">OTP Verified</option>
          <option value="Vehicle Registered">Vehicle Registered</option>
          <option value="Delivery Mode Selected">Delivery Mode Selected</option>
          <option value="Appointment Booked">Appointment Booked</option>
          <option value="Payment Completed">Payment Completed</option>
          <option value="Receipt Generated">Receipt Generated</option>
          <option value="Completed">Completed</option>
          <option value="Rescheduled">Rescheduled</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <button class="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
          @click="fetchOrders(1)">Search</button>
        <button class="px-5 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
          @click="resetFilters">Reset</button>
        <ExportButtons :data="exportData" :columns="exportColumns" fileName="hsrp_orders" />
      </div>

      <!-- Table -->
      <div class="overflow-x-auto bg-gradient-to-br from-green-50 via-indigo-50 to-blue-200 py-8 rounded-2xl shadow-lg">
        <table class="min-w-full table-auto border border-gray-200 rounded-xl overflow-hidden">
          <thead class="bg-white">
            <tr>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-left">Owner Name
              </th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-left">Order Id
              </th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-left">Phone</th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-left">Vehicle
                Type</th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-left">Vehicle
                Category</th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-left">Registered
                Date</th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-left">Status</th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-left">Location
              </th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-left">Pincode
              </th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-center">Views
              </th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-left">Slot Time
              </th>
              <th class="px-4 py-3 border-b font-semibold text-gray-700  shadow-green-600 text-sm text-center">Actions
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(order, idx) in orders" :key="order.hsrp_request_id"
              class="hover:bg-blue-50 transition-colors duration-200">
              <td class="px-4 py-3 border-b">{{ order.name || '-' }}</td>
              <td class="px-4 py-3 border-b">{{ order.fitment_order_id || '-' }}</td>
              <td class="px-4 py-3 border-b">{{ order.phone || '-' }}</td>
              <td class="px-4 py-3 border-b">{{ order.vehicle_type || '-' }}</td>
              <td class="px-4 py-3 border-b">{{ $capitalize(order.vehicle_category || '-') }}</td>
              <td class="px-4 py-3 border-b">{{ formatDate(order.request_created_at) }}</td>
              <td class="px-4 py-3 border-b">
                <span :class="{
                  'bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold': order.order_status === 'Registered',
                  'bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-semibold': order.order_status === 'Pending',
                  'bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-semibold': order.order_status === 'Rejected',
                  'bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-semibold': !['Registered', 'Pending', 'Rejected'].includes(order.order_status),
                }">{{ order.order_status || '-' }}</span>
              </td>
              <td class="px-4 py-3 border-b">{{ order.city || order.state || '-' }}</td>
              <td class="px-4 py-3 border-b">{{ order.pincode || '-' }}</td>
              <td class="px-4 py-3 border-b text-center">
                <button
                  class="text-blue-600 hover:text-blue-800 shadow-xl bg-green-100 transition-colors rounded-full focus:outline-none"
                  @click="openDetailsModal(order)">
                  <EyeIcon class="w-6 h-6 inline" />
                </button>
              </td>
              <td class="px-4 py-3 border-b text-xs">
                <span class="bg-yellow-200 rounded-full p-2 shadow-xl">{{ order.slot_time ? order.slot_time : '-'
                  }}</span>
                <span class="mx-1 text-gray-400">|</span>
                <span class="bg-yellow-200 rounded-full p-2 shadow-xl">{{ order.fitment_date ? order.fitment_date : '-'
                  }}</span>
              </td>
              <td class="px-4 py-3  border-l border-white border-xl text-center ">
                <span v-if="order.order_status === 'Completed'"
                  class="inline-block bg-green-100 text-green-600 shadow-xl hover:bg-green-200 rounded-full p-1">
                  <CheckIcon class="w-6 h-6" />
                </span>
                <template v-else>
                  <div class="flex justify-between">
                    <button
                      class="inline-block text-green-600 hover:bg-green-200  shadow-xl bg-green-50 rounded-full p-1 transition"
                      @click="changeOrderStatus(order, 8)">
                      <ClipboardDocumentIcon class="w-6 h-6" />
                    </button>
                    <button
                      class="inline-block text-yellow-600 hover:bg-yellow-100 shadow-xl bg-yellow-50 rounded-full p-1 transition"
                      @click="openRescheduleModal(order)">
                      <ClockIcon class="w-6 h-6" />
                    </button>
                  </div>
                </template>
              </td>
            </tr>
            <tr v-if="orders.length === 0">
              <td colspan="12" class="text-center text-gray-400 py-8">No records found.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Controls -->
      <Pagination :currentPage="pagination.current_page" :lastPage="pagination.last_page" @change-page="goToPage" />

      <!-- Details Modal -->
      <ReusableModal :show="showDetailsModal" title="HSRP Order Details" size="full" @close="closeDetailsModal">
        <div class="max-h-[90vh] overflow-y-auto px-4 py-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">

            <!-- Customer Information -->
            <section class="bg-blue-50 p-3 rounded-lg shadow-sm">
              <h3 class="text-blue-700 font-bold text-base mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Customer Information
              </h3>
              <div class="space-y-1 text-sm">
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Owner Name:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.name || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Phone:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.phone || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Email:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.email || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Address:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.address || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Pincode:</span>
                  <span class="w-2/3">{{ detailsTarget.pincode || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">City:</span>
                  <span class="w-2/3">{{ detailsTarget.city || '-' }}</span>
                </div>
                <div class="flex">
                  <span class="font-semibold w-1/3">State:</span>
                  <span class="w-2/3">{{ detailsTarget.state || '-' }}</span>
                </div>
              </div>
            </section>

            <!-- Vehicle Details -->
            <section class="bg-green-50 p-3 rounded-lg shadow-sm">
              <h3 class="text-green-700 font-bold text-base mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Vehicle Details
              </h3>
              <div class="space-y-1 text-sm">
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Reg. No:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.registration_number || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Chassis No:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.chassis_number || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Engine No:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.engine_number || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Vehicle Type:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.vehicle_type || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Category:</span>
                  <span class="w-2/3 truncate">{{ $capitalize(detailsTarget.vehicle_category || '-') }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Model:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.vehicle_model || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Manufacturer:</span>
                  <span class="w-2/3 truncate">{{ $capitalize(detailsTarget.manufacturer || '-') }}</span>
                </div>
                <div class="flex">
                  <span class="font-semibold w-1/3">Fuel Type:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.fuel_type || '-' }}</span>
                </div>
              </div>
            </section>

            <!-- HSRP Details -->
            <section class="bg-yellow-50 p-3 rounded-lg shadow-sm">
              <h3 class="text-amber-700 font-bold text-base mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                HSRP Details
              </h3>
              <div class="space-y-1 text-sm">
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">HSRP Type:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.hsrpType || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Issue Type:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.issue_type || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Delivery Mode:</span>
                  <span class="w-2/3 truncate">{{ $capitalize(detailsTarget.delivery_mode || '-') }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Delivery Charge:</span>
                  <span class="w-2/3">₹{{ detailsTarget.delivery_charge || '0' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Base Charge:</span>
                  <span class="w-2/3">₹{{ detailsTarget.base_charge || '0' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">GST:</span>
                  <span class="w-2/3">₹{{ detailsTarget.gst || '0' }}</span>
                </div>
                <div class="flex">
                  <span class="font-semibold w-1/3">Total Charge:</span>
                  <span class="w-2/3 font-medium font-bold text-green-500">₹{{ detailsTarget.total_charge || '0'
                    }}</span>
                </div>
              </div>
            </section>

            <!-- Appointment Details -->
            <section class="bg-purple-50 p-3 rounded-lg shadow-sm">
              <h3 class="text-purple-700 font-bold text-base mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Appointment Details
              </h3>
              <div class="space-y-1 text-sm">
                <div class="flex">
                  <span class="font-semibold w-1/3">Order ID:</span>
                  <span class="w-2/3 text-red-500 font-bold">{{ detailsTarget.fitment_order_id || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Status:</span>
                  <span class="w-2/3">
                    <span :class="{
                      'px-2 py-1 rounded-full text-xs font-medium': true,
                      'bg-green-100 text-green-800': detailsTarget.order_status === 'Completed',
                      'bg-yellow-100 text-yellow-800': detailsTarget.order_status === 'Pending',
                      'bg-red-100 text-red-800': detailsTarget.order_status === 'Cancelled',
                      'bg-blue-100 text-blue-800': !['Completed', 'Pending', 'Cancelled'].includes(detailsTarget.order_status)
                    }">
                      {{ detailsTarget.order_status || '-' }}
                    </span>
                  </span>
                </div>

                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Appointment:</span>
                  <span class="w-2/3">{{ formatDate(detailsTarget.appointment_created_at) }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Fitment Date:</span>
                  <span class="w-2/3">{{ formatDate(detailsTarget.fitment_date) }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Fitment Slot:</span>
                  <span class="w-2/3">{{ detailsTarget.slot_time || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Center ID:</span>
                  <span class="w-2/3">{{ detailsTarget.fitment_center_id || '-' }}</span>
                </div>
                <div class="grid grid-cols-2 gap-4 border-b bg-gray-200 rounded p-4">
                  <div>
                    <span class="font-semibold block text-gray-700">Dealer Name:</span>
                    <span class="text-blue-900">{{ detailsTarget.dealer_name || '-' }} <span
                        v-if="detailsTarget.user_code">({{ detailsTarget.user_code }})</span></span>
                  </div>
                  <div>
                    <span class="font-semibold block text-gray-700">Phone:</span>
                    <span class="text-blue-900">{{ detailsTarget.dealer_phone || '-' }}</span>
                  </div>
                  <div>
                    <span class="font-semibold block text-gray-700">Email:</span>
                    <span class="text-blue-900">{{ detailsTarget.dealer_email || '-' }}</span>
                  </div>
                </div>


              </div>
            </section>

            <!-- Payment Information -->
            <section class="bg-indigo-50 p-3 rounded-lg shadow-sm">
              <h3 class="text-indigo-700 font-bold text-base mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                </svg>
                Payment Information
              </h3>
              <div class="space-y-1 text-sm">
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Method:</span>
                  <span class="w-2/3 truncate">{{ $capitalize(detailsTarget.payment_method || '-') }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Transaction ID:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.transaction_id || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Order ID:</span>
                  <span class="w-2/3 truncate">{{ detailsTarget.payment_order_id || '-' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Status:</span>
                  <span class="w-2/3">
                    <span :class="{
                      'px-2 py-1 rounded-full text-xs font-medium': true,
                      'bg-green-100 text-green-800': detailsTarget.payment_status === 'Paid',
                      'bg-yellow-100 text-yellow-800': detailsTarget.payment_status === 'Created',
                      'bg-red-100 text-red-800': detailsTarget.payment_status === 'Failed',
                      'bg-gray-100 text-gray-800': !['Paid', 'Created', 'Failed'].includes(detailsTarget.payment_status)
                    }">
                      {{ $capitalize(detailsTarget.payment_status || '-') }}
                    </span>
                  </span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Base Amount:</span>
                  <span class="w-2/3">₹{{ detailsTarget.base_amount || '0' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Delivery:</span>
                  <span class="w-2/3">₹{{ detailsTarget.payment_delivery_charge || '0' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">GST:</span>
                  <span class="w-2/3">₹{{ detailsTarget.payment_gst || '0' }}</span>
                </div>
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Total:</span>
                  <span class="w-2/3 font-medium">₹{{ detailsTarget.payment_total || '0' }}</span>
                </div>
                <div class="flex">
                  <span class="font-semibold w-1/3">Payment Date:</span>
                  <span class="w-2/3">{{ formatDate(detailsTarget.payment_created_at) }}</span>
                </div>
              </div>
            </section>

            <!-- Order Status -->
            <section class="bg-rose-50 p-3 rounded-lg shadow-sm">
              <h3 class="text-rose-700 font-bold text-base mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Order Status
              </h3>
              <div class="space-y-1 text-sm">
                <div class="flex border-b border-gray-200 pb-1">
                  <span class="font-semibold w-1/3">Receipt:</span>
                  <span class="w-2/3">
                    <span :class="{
                      'px-2 py-1 rounded-full text-xs font-medium': true,
                      'bg-green-100 text-green-800': detailsTarget.order_status === 'Receipt Generated',
                      'bg-gray-100 text-gray-800': detailsTarget.order_status !== 'Receipt Generated'
                    }">
                      {{ detailsTarget.order_status === 'Receipt Generated' ? 'Generated' : 'Not Generated' }}
                    </span>
                  </span>
                </div>
                <div class="flex">
                  <span class="font-semibold w-1/3">Created:</span>
                  <span class="w-2/3">{{ formatDate(detailsTarget.created_at) }}</span>
                </div>
              </div>

            </section>

          </div>

        </div>
        <template #footer>
          <div class="flex justify-end space-x-3">
            <button
              class="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition flex items-center"
              @click="closeDetailsModal">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Close
            </button>
          </div>

        </template>
      </ReusableModal>

      <ReusableModal :show="showRescheduleModal" @close="closeRescheduleModal" class="">
        <div class="p-2">
          <span class="text-gray-800 font-bold ">{{ rescheduleForm.order?.name || '-' }}({{ rescheduleForm.order?.fitment_order_id || '-' }})</span>
          <label class="block mb-2">Select New Date & Time:</label>
          <flatPickr v-model="rescheduleForm.datetime" :config="flatpickrConfig"
            class="border rounded px-3 py-2 mb-4 w-full" placeholder="Pick date and time" />

          <label class="block mb-2">Remark</label>
          <select v-model="rescheduleForm.remarkType" class="border rounded px-3 py-2 mb-4 w-full">
            <option value="" disabled>Select reason</option>
            <option value="Customer Not Available">Customer Not Available</option>
            <option value="Vehicle Not Present">Vehicle Not Present</option>
            <option value="Fitment Center Closed">Fitment Center Closed</option>
            <option value="Technical Issue">Technical Issue</option>
            <option value="Other">Other</option>
          </select>

          <div v-if="rescheduleForm.remarkType === 'Other'">
            <input v-model="rescheduleForm.customRemark" type="text" class="border rounded px-3 py-2 mb-4 w-full"
              placeholder="Enter custom remark" />
          </div>

          <button class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700" @click="submitReschedule"
            :disabled="!rescheduleForm.datetime || !rescheduleForm.remarkType || (rescheduleForm.remarkType === 'Other' && !rescheduleForm.customRemark)">
            Save
          </button>
        </div>
      </ReusableModal>

    </div>
  </FactoryLayout>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData';
import Pagination from '@/components/Pagination.vue';
import ExportButtons from '@/components/admin/ExportButtons.vue';
import { EyeIcon, ClipboardDocumentIcon, ClockIcon, CheckCircleIcon, CheckIcon } from '@heroicons/vue/24/outline';
import ReusableModal from '@/components/ReusableModal.vue';
import OrderProgress from '@/components/OrderProgress.vue';
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
import FactoryLayout from '@/layout/FactoryLayout.vue';
// Map UI label to backend step number
const statusMap = {
  'Registration': 1,
  'OTP Verified': 2,
  'Vehicle Registered': 3,
  'Delivery Mode Selected': 4,
  'Paid': 5,
  'Booked': 6,
  'Receipt Generated': 7,
  'Completed': 8,
  'Rescheduled': 9,
  'Cancelled': 10,
};

export default {
  name: 'OrderList',
  components: { FactoryLayout, flatPickr, Pagination, ExportButtons, ClockIcon, ClipboardDocumentIcon, CheckIcon, EyeIcon, ReusableModal, OrderProgress },
  data() {
    return {
      showRescheduleModal: false,
      rescheduleForm: {
        datetime: '',
        remarkType: '',
        customRemark: '',
      },
      flatpickrConfig: {
        enableTime: true,
        dateFormat: "Y-m-d H:i",
        minDate: "today"
      },
      orders: [],
      filters: {
        search: '',
        from: '',
        to: '',
        vehicleCategory: '',
        status: '',
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 25,
        total: 0,
      },
      showDetailsModal: false,
      detailsTarget: {},
      rescheduleForm: { 
        order: null,
        date: '',
        time: '',
        datetime: '',
        remarkType: '',
        customRemark: '',
      },

    };
  },
  created() {
    this.fetchOrders(1);
  },
  methods: {
    async fetchOrders(page = 1) {
      let params = [];
      if (this.filters.from) params.push(`date_from=${this.filters.from}`);
      if (this.filters.to) params.push(`date_to=${this.filters.to}`);
      if (this.filters.status) {
        const statusNumber = statusMap[this.filters.status];
        if (statusNumber !== undefined) {
          params.push(`status=${statusNumber}`);
        }
      }
      if (this.filters.search) params.push(`search=${this.filters.search}`);
      if (this.filters.vehicleCategory) params.push(`vehicleCategory=${this.filters.vehicleCategory}`);
      params.push(`page=${page}`);
      params.push(`per_page=${this.pagination.per_page}`);
      const query = params.length ? `?${params.join('&')}` : '';
      const { data, fetchData } = useFetchData(`${this.$apiBase}/printer/orders${query}`);
      await fetchData({ method: 'POST' });
      if (data.value && data.value.status && data.value.data) {
        this.orders = data.value.data.data;
        this.pagination = {
          current_page: data.value.data.current_page,
          last_page: data.value.data.last_page,
          per_page: data.value.data.per_page,
          total: data.value.data.total,
        };
      } else {
        this.orders = [];
        this.pagination = {
          current_page: 1,
          last_page: 1,
          per_page: 10,
          total: 0,
        };
      }
    },
    goToPage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.fetchOrders(page);
      }
    },
    async changeOrderStatus(order, status) {
      const statusLabel = status === 8 ? 'Completed' : 'Rescheduled';
      if (!confirm(`Are you sure you want to mark this order as "${statusLabel}"?`)) return;

      const { fetchData } = useFetchData(
        `${this.$apiBase}/printer/orders/${order.hsrp_request_id}/status`
      );

      try {
        await fetchData({
          method: 'POST', // Fixed typo: was 'PAre OST'
          body: { status },
        });

        this.$toast.success(`Order marked as ${statusLabel}`);
        this.fetchOrders(this.pagination.current_page);
      } catch (error) {
        this.$toast.error(error?.message || 'Failed to update status');
      }
    },
    openRescheduleModal(order) {
      this.rescheduleForm.order = order;
      this.rescheduleForm.date = '';
      this.rescheduleForm.time = '';
      this.rescheduleForm.datetime = '';
      this.rescheduleForm.remarkType = '';
      this.rescheduleForm.customRemark = '';
      this.showRescheduleModal = true;
    },
    closeRescheduleModal() {
      this.showRescheduleModal = false;
    },

    async submitReschedule() {
      if (!this.rescheduleForm.datetime) return;
      const [fitment_date, slot_time] = this.rescheduleForm.datetime.split(' ');

      const remarks =
        this.rescheduleForm.remarkType === 'Other'
          ? this.rescheduleForm.customRemark
          : this.rescheduleForm.remarkType;

      const { fetchData } = useFetchData(
        `${this.$apiBase}/printer/orders/${this.rescheduleForm.order.hsrp_request_id}/status`
      );
      await fetchData({
        method: 'POST',
        body: {
          status: 9,
          fitment_date,
          slot_time,
          remarks,
        },
      });
      this.$toast.success('Order rescheduled!');
      this.showRescheduleModal = false;
      this.fetchOrders(this.pagination.current_page);
    },
    resetFilters() {
      this.filters = {
        search: '',
        from: '',
        to: '',
        vehicleCategory: '', // Fixed typo: was vehicleType
        status: '',
      };
      this.fetchOrders(1);
    },
    formatDate(dateStr) {
      if (!dateStr) return '-';
      return new Date(dateStr).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    },
    openDetailsModal(order) {
      this.detailsTarget = { ...order };
      this.showDetailsModal = true;
    },
    closeDetailsModal() {
      this.showDetailsModal = false;
      this.detailsTarget = {};
    },
  },
  computed: {
    exportColumns() {
      return [
        { label: '#', key: 'index' },
        { label: 'Reg. No.', key: 'registration_number' },
        { label: 'Owner', key: 'name' },
        { label: 'Phone', key: 'phone' },
        { label: 'Chassis', key: 'chassis_number' },
        { label: 'Vehicle Type', key: 'vehicle_type' },
        { label: 'Vehicle Category', key: 'vehicle_category' },
        { label: 'Registered', key: 'request_created_at' },
        { label: 'Status', key: 'order_status' },
        { label: 'Location', key: 'city' },
      ];
    },
    exportData() {
      return this.orders.map((o, i) => ({
        index: (this.pagination.current_page - 1) * this.pagination.per_page + i + 1,
        registration_number: o.registration_number,
        name: o.name,
        phone: o.phone,
        chassis_number: o.chassis_number,
        vehicle_type: o.vehicle_type,
        vehicle_category: o.vehicle_category,
        request_created_at: this.formatDate(o.request_created_at),
        order_status: o.order_status,
        dealer_id: o.dealer_id,
        city: o.city,
      }));
    },
  },
};
</script>
