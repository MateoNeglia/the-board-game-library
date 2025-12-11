<template>
  <BaseModal
    :modelValue="modelValue"
    :title="title"
    :size="size"
    :cancelText="cancelText"
    :confirmText="confirmText"
    @update:modelValue="$emit('update:modelValue', $event)"
    @confirm="$emit('confirm')"
    @cancel="$emit('cancel')"
  >
    <p v-if="message" v-html="message" />

    <!-- Juegos -->
    <p 
      v-else-if="game && game.id" 
      v-html="`¿Estás seguro de eliminar el juego <strong>${game.name}</strong>?`" 
    />

    <!-- Usuarios -->
    <p 
      v-else-if="user && user.id" 
      v-html="`¿Estás seguro de eliminar al usuario <strong>${user.displayName}</strong>?`" 
    />

    <slot />
  </BaseModal>
</template>

<script setup>
import BaseModal from './BaseModal.vue';

defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: 'Confirmar eliminación' },
  message: { type: String, default: '' },
  game: { type: Object, default: () => null },
  user: { type: Object, default: () => null },
  size: { type: String, default: 'md' },
  cancelText: { type: String, default: 'Cancelar' },
  confirmText: { type: String, default: 'Eliminar' }
});

defineEmits(['update:modelValue', 'confirm', 'cancel']);
</script>
