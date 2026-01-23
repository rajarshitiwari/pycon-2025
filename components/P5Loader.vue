<template>
  <div class="flex flex-col items-center justify-center my-4 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800" :style="{ height: height + 'px' }">
    <div :id="canvasId" class="w-full h-full flex items-center justify-center"></div>
    
    <div v-if="loading" class="absolute text-sm font-mono opacity-50 animate-pulse">
      {{ status }}
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, shallowRef } from 'vue'

const props = defineProps({
  src: { type: String, required: true }, 
  height: { default: '400' }
})

const loading = ref(true)
const status = ref('Initializing...')
const canvasId = `p5-canvas-${Math.random().toString(36).substr(2, 9)}`
const p5Instance = shallowRef(null)

// Function to load P5 from CDN
const loadP5 = () => {
  return new Promise((resolve, reject) => {
    if (window.p5) return resolve(window.p5)
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js'
    script.onload = () => resolve(window.p5)
    script.onerror = reject
    document.head.appendChild(script)
  })
}

onMounted(async () => {
  try {
    status.value = 'Loading p5.js...'
    await loadP5()
    
    status.value = `Loading ${props.src}.js...`
    
    // We go up one level from /components to reach the root, then into /snippets
    const module = await import(`../snippets/${props.src}.js`)
    const sketch = module.default

    if (!sketch) throw new Error('No default export found in snippet')

    status.value = 'Rendering...'
    
    // Use the ID instead of a ref to ensure we target the correct element
    const container = document.getElementById(canvasId)
    p5Instance.value = new window.p5(sketch, container)
    
    loading.value = false
  } catch (err) {
    console.error('P5Loader Error:', err)
    status.value = `Error: ${err.message}`
  }
})

onUnmounted(() => {
  if (p5Instance.value) {
    p5Instance.value.remove()
  }
})
</script>