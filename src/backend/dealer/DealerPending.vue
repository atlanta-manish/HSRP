<template>
  <div>
    <button @click="$emit('back')" class="mb-4 px-4 py-2 bg-gray-200 rounded">Back</button>
    <h2 class="text-xl font-bold">Dealer Pending Actions</h2>
    <p>Content for Dealer Pending Actions goes here.</p>
  </div>
</template>

<script>
export default {
  name: 'DealerPending'
}
</script>
