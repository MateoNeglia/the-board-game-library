<script setup>
import { computed } from "vue";

const props = defineProps({
  type: { type: String, default: "info" },
  closable: { type: Boolean, default: false },
});

const messageTypeText = computed(() => {
  
  switch (props.type) {
    case "danger": return "error";
    case "success": return "success";
    case "warning": return "warning";
    case "info": return "info";
    default: return "info";
  }
});
</script>

<template>
  <v-alert
    :type="messageTypeText"
    :color="messageTypeText"
    :closable="closable"
    @click:close="$emit('close')"
  >
    <slot />
  </v-alert>
</template>
