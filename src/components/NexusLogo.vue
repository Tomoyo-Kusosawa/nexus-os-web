<template>
  <div
    :class="[
      'relative shrink-0 overflow-hidden rounded-[22%] shadow-[0_2px_8px_rgba(15,23,42,0.12)] ring-1 ring-slate-900/5 bg-[#f5f4f0] select-none transition-transform duration-300 hover:scale-105',
      customClass || 'w-8 h-8'
    ]"
  >
    <img
      src="/nexus-logo.png"
      alt="NexusOS Logo"
      class="w-full h-full object-cover"
      draggable="false"
    />
  </div>
</template>

<script setup>
defineProps({
  customClass: {
    type: String,
    default: ''
  }
})
</script>