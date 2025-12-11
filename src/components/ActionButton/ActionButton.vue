<script setup>
import { computed } from "vue";
import Loader from "../LoaderSpinner/LoaderSpinner.vue";

const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
  text: {
    type: String,
    default: "Submit",
  },
  color: {
    type: String,
    default: "primary",
  },
  bgColor: {
    type: String,
    default: null,
  },
  textColor: {
    type: String,
    default: null,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  fullWidth: {
    type: Boolean,
    default: true,
  },
  type: {
    type: String,
    default: "submit",
  },
  variant: {
    type: String,
    default: "bootstrap",
    validator: (value) => ["bootstrap", "vuetify"].includes(value),
  },
});

const emit = defineEmits(["click"]);

//mapeo del theme
const themeColors = {
  primary: "var(--color-primary)",
  secondary: "var(--color-secondary)",
  accent: "var(--color-accent)",
  navy: "var(--color-primary-navy)",
  mustard: "var(--color-accent-mustard)",
  warmgray: "var(--color-neutral-warm-gray)",
  brown: "var(--color-neutral-brown)",
  info: "var(--color-primary-navy)",
  warning: "var(--color-accent-mustard)",
  error: "var(--color-accent-terracotta)",
  success: "var(--notify-success)",
};

const buttonClass = computed(() => {
  if (props.variant === "vuetify") {
    return `action-btn ${props.fullWidth ? "w-100" : ""}`;
  }
  return `btn btn-${props.color} ${props.fullWidth ? "w-100" : ""}`;
});

const inlineStyles = computed(() => {
  const styles = {};
  
  
  if (props.variant === "vuetify") {
  
    if (props.bgColor) {
      styles.backgroundColor = themeColors[props.bgColor] || props.bgColor;
    } else if (props.color) {
      styles.backgroundColor = themeColors[props.color] || props.color;
    }
   
  
    if (props.textColor) {
      styles.color = themeColors[props.textColor] || props.textColor;
    } else {
      styles.color = "#ffffff";
    }
  } else {  
    if (props.bgColor) {
      styles.backgroundColor = themeColors[props.bgColor] || props.bgColor;
    }
    if (props.textColor) {
      styles.color = themeColors[props.textColor] || props.textColor;
    }
  }
  
  return styles;
});

function handleClick(event) {
  if (!props.loading && !props.disabled) {
    emit("click", event);
  }
}
</script>

<template>
  <button
    v-if="variant === 'bootstrap'"
    :type="type"
    :class="buttonClass"
    :style="inlineStyles"
    :disabled="loading || disabled"
    @click="handleClick"
  >
    <slot v-if="!loading">{{ text }}</slot>
    <Loader v-else />
  </button>
  
  <button
    v-else
    :type="type"
    :class="buttonClass"
    :style="inlineStyles"
    :disabled="loading || disabled"
    @click="handleClick"
  >
    <slot v-if="!loading">{{ text }}</slot>
    <Loader v-else />
  </button>
</template>

<style scoped>
.action-btn {
  padding: 10px 24px;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 64px;
}

.action-btn:hover:not(:disabled) {
  opacity: 0.9;
  transform: translateY(-1px);
}

.action-btn:active:not(:disabled) {
  transform: translateY(0);
}

.action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.w-100 {
  width: 100%;
}
</style>
