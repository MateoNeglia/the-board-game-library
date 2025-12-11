<script setup>
import { reactive, watch, computed } from "vue";
import { useVuelidate } from "@vuelidate/core";
import { gameValidations } from "../../validations/gameValidation.js";

import BaseModal from "./BaseModal.vue";
import ActionButton from "../ActionButton/ActionButton.vue";
import ImageUploader from "../ImageUploader/ImageUploader.vue";

const props = defineProps({
  modelValue: Boolean,
  loading: Boolean,
  form: { type: Object, required: true }
});

const emit = defineEmits(["update:modelValue", "submit"]);


const localForm = reactive({
  name: "",
  description: "",
  player_count: "",
  duration: "",
  cover: null,
  ...props.form
});


watch(
  () => props.form,
  (newForm) => Object.assign(localForm, newForm),
  { deep: true }
);


const rules = computed(() => gameValidations);
const v$ = useVuelidate(rules, localForm);


const close = () => {
  if (!props.loading) emit("update:modelValue", false);
};


const submitForm = async () => {
  const valid = await v$.value.$validate();
  if (!valid) return;
  
  emit("submit", { ...localForm }, localForm.cover);
};
</script>

<template>
  <BaseModal
    :model-value="modelValue"
    title="Crear Juego"
    :loading="loading"
    @update:modelValue="emit('update:modelValue', $event)"
  >
    <form id="create-game-form" @submit.prevent="submitForm">

      
      <div class="mb-3">
        <label class="form-label">Nombre *</label>
        <input
          v-model="localForm.name"
          class="form-control"
          :class="{ 'is-invalid': v$.name.$error }"
        />
        <div v-if="v$.name.$error" class="invalid-feedback">
          <div v-if="v$.name.required.$invalid">El nombre es obligatorio.</div>
          <div v-if="v$.name.minLength.$invalid">Mínimo 3 caracteres.</div>
        </div>
      </div>

      
      <div class="mb-3">
        <label class="form-label">Descripción</label>
        <textarea
          v-model="localForm.description"
          class="form-control"
          rows="3"
          :class="{ 'is-invalid': v$.description.$error }"
        />
        <div v-if="v$.description.$error" class="invalid-feedback">
          <div v-if="v$.description.maxLength.$invalid">
            Máximo 500 caracteres.
          </div>
        </div>
      </div>

      
      <div class="row">
        <div class="col mb-3">
          <label class="form-label">Jugadores *</label>
          <input
            v-model="localForm.player_count"
            class="form-control"
            placeholder="Ej: 2 a 5 jugadores"
            :class="{ 'is-invalid': v$.player_count.$error }"
          />
          <div v-if="v$.player_count.$error" class="invalid-feedback">
            <div v-if="v$.player_count.required.$invalid">Campo obligatorio.</div>
            <div v-if="v$.player_count.maxLength.$invalid">Máximo 20 caracteres.</div>
          </div>
        </div>

        <div class="col mb-3">
          <label class="form-label">Duración *</label>
          <input
            v-model="localForm.duration"
            class="form-control"
            placeholder="Ej: 20 minutos"
            :class="{ 'is-invalid': v$.duration.$error }"
          />
          <div v-if="v$.duration.$error" class="invalid-feedback">
            <div v-if="v$.duration.required.$invalid">Campo obligatorio.</div>
            <div v-if="v$.duration.maxLength.$invalid">Máximo 20 caracteres.</div>
          </div>
        </div>
      </div>

      <!-- COVER -->
      <ImageUploader
        v-model="localForm.cover"
      />

    </form>

    <template #footer>
      <ActionButton
        text="Cancelar"
        color="warmgray" 
        variant="vuetify" 
        :full-width="false"
        :disabled="loading"
        @click="close"
      />

      <ActionButton
        text="Crear"
        color="primary"
        type="submit"
        variant="vuetify" 
        :full-width="false"
        form="create-game-form"
        :loading="loading"
        :disabled="loading"
      />
    </template>
  </BaseModal>
</template>
