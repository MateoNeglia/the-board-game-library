<script setup>
import { ref, reactive, computed, watch } from 'vue';
import { useVuelidate } from '@vuelidate/core';
import { createPricingValidations } from '../../validations/pricingValidations.js';
import BaseModal from './BaseModal.vue';
import FormError from '../FormError/FormError.vue';

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  loading: { type: Boolean, default: false }
});

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel']);

const localForm = reactive({
  title: "",
  price: 0,
  billingPeriod: "month",
  description: "",
  features: [""]
});

const rules = computed(() => createPricingValidations(localForm));
const v$ = useVuelidate(rules, localForm);

function addFeature() {
  localForm.features.push("");
}

function removeFeature(idx) {
  if (localForm.features.length > 1) localForm.features.splice(idx, 1);
}

async function handleConfirm() {  
  const valid = await v$.value.$validate();  
  
  if (!valid) return;
  emit('confirm', { ...localForm });
}
</script>

<template>
  <BaseModal
    :modelValue="modelValue"
    title="Crear nuevo plan"
    size="lg"
    cancelText="Cancelar"
    confirmText="Crear"
    :loading="loading"
    @update:modelValue="$emit('update:modelValue', $event)"
    @confirm="handleConfirm"
    @cancel="$emit('cancel')"
  >
    <form @submit.prevent="handleConfirm">
      <div class="mb-3">
        <label class="form-label">Título</label>
        <input v-model="localForm.title" class="form-control" :class="{ 'is-invalid': v$.title.$error }" />
        <FormError :errors="v$.title?.$errors.map(e => e.$message)" />
      </div>
      <div class="mb-3">
        <label class="form-label">Precio (USD)</label>
        <input v-model="localForm.price" type="number" min="0" step="0.01" class="form-control" :class="{ 'is-invalid': v$.price.$error }" />
        <FormError :errors="v$.price?.$errors.map(e => e.$message)" />
      </div>
      <div class="mb-3">
        <label class="form-label">Periodo de facturación</label>
        <select v-model="localForm.billingPeriod" class="form-select" :class="{ 'is-invalid': v$.billingPeriod.$error }">
          <option value="month">Mensual</option>
          <option value="year">Anual</option>
        </select>
        <FormError :errors="v$.billingPeriod?.$errors.map(e => e.$message)" />
      </div>
      <div class="mb-3">
        <label class="form-label">Descripción</label>
        <textarea v-model="localForm.description" class="form-control" rows="3" :class="{ 'is-invalid': v$.description.$error }"></textarea>
        <FormError :errors="v$.description?.$errors.map(e => e.$message)" />
      </div>
      <div class="mb-3">
        <label class="form-label">Características</label>
        <div v-for="(feat, i) in localForm.features" :key="i" class="input-group mb-2">
          <input v-model="localForm.features[i]" class="form-control"  />
          <button class="btn btn-danger" @click.prevent="removeFeature(i)">X</button>          
        </div>
        
        <button class="btn btn-secondary btn-sm" @click.prevent="addFeature">Agregar feature</button>
      </div>
    </form>
  </BaseModal>
</template>