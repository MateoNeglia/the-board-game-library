<script setup>
const props = defineProps({
  errors: {
    type: Array,
    default: () => []
  }
});
</script>

<template>
  <transition name="fade">
    <ul v-if="errors.length" class="form-error-list mt-1">
      <li v-for="(msg, i) in errors" :key="i" class="form-error-item">
        {{ msg }}
      </li>
    </ul>
  </transition>
</template>

<style scoped>
.form-error-list {
  padding-left: 0;
  list-style: none;
  margin: 0;
}

.form-error-item {
  color: #d93025;
  font-size: 0.875rem;
  line-height: 1.2;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
