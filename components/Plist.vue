<template>
  <div class="plist-container" :class="[markerTypeClass, colorClass]">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  marker: { default: 'dot' }, 
  color: { default: 'black' }
})

const isPreset = computed(() => ['dot', 'arrow', 'dash', 'check'].includes(props.marker))
const markerTypeClass = computed(() => isPreset.value ? `marker-${props.marker}` : 'marker-custom')

const colorClass = computed(() => {
  const colors = {
    'blue': 'text-blue-600 dark:text-blue-400',
    'green': 'text-green-600 dark:text-green-400',
    'red': 'text-red-600 dark:text-red-400',
    'black': 'text-gray-900 dark:text-gray-100'
  }
  return colors[props.color] || colors.black
})
</script>

<style scoped>
.plist-container :deep(ul) { 
  @apply list-none p-0 ml-6 !important;
}

.plist-container :deep(li) { 
  @apply relative mb-2 !important; /* Tightened for dense slides */
  padding-left: 0.5rem;
}

/* THE MARKER */
.marker-dot :deep(li::before) { content: "•"; @apply absolute -left-4 font-bold z-10; }
.marker-arrow :deep(li::before) { content: "→"; @apply absolute -left-5 font-bold z-10; }
.marker-custom :deep(li::before) { 
  content: v-bind('`"${marker}"`'); 
  @apply absolute -left-6 font-bold text-center w-6 h-6 z-10 flex items-center justify-center bg-white dark:bg-[#121212]; 
}

/* THE UPWARD CONNECTOR LINE */
/* This ensures the line only appears when the LI itself appears */
.plist-container :deep(li:not(:first-child)::after) {
  content: "";
  position: absolute;
  left: -1.15rem; 
  bottom: 1.1rem; /* Adjust based on font size to reach the item above */
  height: 1.5rem;  /* The length of the connector */
  width: 1px;
  background-color: currentColor;
  opacity: 0.3;
  z-index: 0;
}
</style>