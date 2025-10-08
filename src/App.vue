<template>
  <div class="flex flex-col min-h-screen">
   
    <main class="flex-1">
      <router-view />
    </main>
    
  </div>
</template>

<script setup>

</script>

<style>
body {
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}


.fc .fc-button-primary:disabled {
  background-color: #0a54e7 !important;  
  color: #fcfcfc !important;           
}

.fc .fc-button-primary {
    background-color: #0a54e7 !important;  
  color: #fcfcfc !important; 
}

input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type=number] {
  -moz-appearance: textfield;
}

</style>


