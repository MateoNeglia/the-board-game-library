<script setup>
import { computed } from 'vue';
import ActionButton from '../../components/ActionButton/ActionButton.vue';

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  size: { type: String, default: 'md' }, 
  backdrop: { type: String, default: 'rgba(0,0,0,.5)' },
  cancelText: { type: String, default: 'Cancelar' },
  confirmText: { type: String, default: 'Aceptar' },
  loading: { type: Boolean, default: false }
});

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel']);

const dialogSizeClass = computed(() => {
  if (props.size === 'lg') return 'modal-lg';
  if (props.size === 'sm') return 'modal-sm';
  return '';
});

function handleClose() {
  emit('update:modelValue', false);
}
function handleCancel() {
  emit('cancel');
  emit('update:modelValue', false);
}
</script>

<template>
  <div v-if="modelValue" class="modal d-block" tabindex="-1" :style="{ background: backdrop }">
    <div class="modal-dialog" :class="dialogSizeClass">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">{{ title }}</h5>
          <button type="button" class="btn-close" @click="handleClose"></button>
        </div>
        <div class="modal-body">
          <slot />
        </div>
        <div class="modal-footer">
          <slot name="footer">
            <ActionButton  :text="cancelText" color="warmgray" variant="vuetify" :full-width="false" @click="handleCancel"/>
            <ActionButton  :text="confirmText" color="primary" variant="vuetify" :full-width="false" :loading="loading" @click="$emit('confirm')"/>
          </slot>
        </div>
      </div>
    </div>
  </div>
  
</template>



