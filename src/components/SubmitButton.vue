<script setup>
import { computed } from "vue";

const props = defineProps({
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
});

const isDisabled = computed(() => props.loading || props.disabled);
</script>

<template>
  <button type="submit" class="btn btn-primary w-100" :disabled="isDisabled">
    <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
    <slot />
  </button>  
</template>


