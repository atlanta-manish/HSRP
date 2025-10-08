<template>
    <footer class="relative bg-blue-700 backdrop-blur-md text-white py-10 shadow-inner border-t border-white/20">
      <div class="absolute inset-0 z-0 bg-cover bg-center opacity-30" style="background-image: url('/public/city.jpg');"></div>
  
      <div class="relative z-10 max-w-7xl mx-auto px-6">
        <!-- Top Section -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8 text-sm">
          <div>
            <h3 class="font-semibold mb-2">Quick Links</h3>
            <ul class="space-y-1">
              <li><router-link to="/faq" class="hover:underline">FAQ</router-link></li>
              <li><router-link to="/privacy" class="hover:underline">Privacy Policy</router-link></li>
              <li><router-link to="/refund-policy" class="hover:underline">Refund & Cancellation Policy</router-link></li>
              <li><router-link to="/secure-transaction" class="hover:underline">Safe & Secure Transaction</router-link></li>
            </ul>
          </div>
          <div>
            <h3 class="font-semibold mb-2">Information</h3>
            <ul class="space-y-1">
              <li><router-link to="/terms" class="hover:underline">Terms & Conditions</router-link></li>
              <li><router-link to="/notifications" class="hover:underline">Government Notifications</router-link></li>
              <li><router-link to="/about-hsrp" class="hover:underline">About HSRP</router-link></li>
            </ul>
          </div>
          <div>
            <h3 class="font-semibold mb-2">Support</h3>
            <ul class="space-y-1">
              <li><router-link to="/grievance" class="hover:underline">Grievance Redressal</router-link></li>
              <li><router-link to="/reprint-receipt" class="hover:underline">Reprint Receipt</router-link></li>
              <li><router-link to="/contact" class="hover:underline">Contact Us</router-link></li>
            </ul>
          </div>
          <div>
            <h3 class="font-semibold mb-2">Connect</h3>
            <div>
              <h3 class="text-xl font-semibold">Phone Support</h3>
              <p class="text-blue-100">+91-9876543210</p>
              <p class="text-blue-100 text-sm">Mon - Sat, 10:00 AM – 6:00 PM</p>
            </div>
          </div>
        </div>
  
        <!-- Bottom Section -->
        <div class="flex flex-col sm:flex-row justify-between items-center text-xs border-t border-white/20 pt-4">
          <span>&copy; {{ currentYear }} HSRP Portal. All rights reserved.</span>
          <span>Maintained with ❤️ by Atlanta System Pvt. Ltd.</span>
        </div>
      </div>
    </footer>
  </template>
  
  <script setup>
const currentYear = new Date().getFullYear()
</script>