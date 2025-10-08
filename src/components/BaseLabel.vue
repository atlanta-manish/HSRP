<template>
  <h2 :class="computedClass">
    <slot />
  </h2>
</template>

<script>
export default {
  name: 'BaseLabel',
  props: {
    size: {
      type: String,
      default: 'xl', // e.g., 'lg', '2xl'
    },
    weight: {
      type: String,
      default: 'bold',
    },
    color: {
      type: String,
      default: 'black',
    },
    margin: {
      type: String,
      default: 'mb-8',
    },
    flex: {
      type: Boolean,
      default: true,
    },
    extra: {
      type: String,
      default: '',
    },
  },
  computed: {
    computedClass() {
      return [
        `text-${this.size}`,
        `font-${this.weight}`,
        `text-${this.color}`,
        this.margin,
        this.flex ? 'flex items-center' : '',
        this.extra,
      ].join(' ');
    },
  },
}
</script>
