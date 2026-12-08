<script setup>
import { computed } from 'vue'

const props = defineProps({
  kind: {
    type: String,
    required: true,
    validator: (value) => ['mom', 'factory', 'research'].includes(value),
  },
})

const source = computed(() => `${import.meta.env.BASE_URL}product-art/${props.kind}.webp`)
</script>

<template>
  <img
    class="product-visual"
    :src="source"
    width="960"
    height="384"
    alt=""
    loading="lazy"
    decoding="async"
  >
</template>

<style scoped>
.product-visual {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 2.5;
  object-fit: cover;
}
</style>
