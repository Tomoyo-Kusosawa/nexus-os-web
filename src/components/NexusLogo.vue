<template>
  <div class="nexus-logo w-8 h-8 shadow-sm" :class="customClass">
    <span class="nexus-logo-text text-[17px] translate-y-[1px]">N</span>
    <div class="nexus-logo-dot"></div>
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

<style scoped>
.nexus-logo {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #0f172a; 
  border-radius: 18.75%; 
  flex-shrink: 0;
}
.nexus-logo-text {
  color: #f8fafc;
  font-weight: 900;
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1;
  user-select: none;
}
.nexus-logo-dot {
  position: absolute;
  background-color: #67e8f9;
  border-radius: 50%;
  width: 9.375%;  
  height: 9.375%; 
  top: 20.3%;     
  right: 20.3%;
}
</style>
