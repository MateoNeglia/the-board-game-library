<script setup>
import { reactive, watch } from "vue";
import { useVuelidate } from "@vuelidate/core";
import { gameValidations } from "../../validations/gameValidation.js";
import BaseModal from "./BaseModal.vue";
import ImageUploader from "../ImageUploader/ImageUploader.vue";

const props = defineProps({
  modelValue: Boolean,
  loading: Boolean,
  form: Object,
  selectedGame: Object
});

const emits = defineEmits(["update:modelValue", "submit", "close"]);

// Local reactive copy to keep validation internal
const localForm = reactive({
  name: "",
  description: "",
  player_count: "",
  duration: "",
  cover: null
});

// Sync when modal opens
watch(
  () => props.modelValue,
  (open) => {
    if (open && props.selectedGame) {
      Object.assign(localForm, {
        name: props.selectedGame.name,
        description: props.selectedGame.description,
        player_count: props.selectedGame.player_count,
        duration: props.selectedGame.duration,
        cover: null
      });
    }
  },
  { immediate: true }
);

const v$ = useVuelidate(gameValidations, localForm);

async function confirm() {
  await v$.value.$validate();

  if (!v$.value.$error) {
    emits("submit", { ...localForm }, localForm.cover);
  }
}

</script>

<template>
  <BaseModal
    :model-value="modelValue"
    title="Editar Juego"
    :loading="loading"
    confirm-text="Guardar"
    @update:modelValue="emits('update:modelValue', $event)"
    @confirm="confirm"
  >
    <!-- Form content -->
    <div class="mb-3">
      <label class="form-label">Nombre *</label>
      <input
        v-model="localForm.name"
        type="text"
        class="form-control"
        :class="{ 'is-invalid': v$.name.$error }"
      />
      <div v-if="v$.name.$error" class="invalid-feedback">
        El nombre es obligatorio y debe tener al menos 3 caracteres.
      </div>
    </div>

    <div class="mb-3">
      <label class="form-label">Descripción</label>
      <textarea
        v-model="localForm.description"
        rows="3"
        class="form-control"
        :class="{ 'is-invalid': v$.description.$error }"
      />
      <div v-if="v$.description.$error" class="invalid-feedback">
        Máximo 300 caracteres.
      </div>
    </div>

    <div class="row">
      <div class="col mb-3">
        <label class="form-label">Jugadores *</label>
        <input
          v-model="localForm.player_count"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': v$.player_count.$error }"
        />
        <div v-if="v$.player_count.$error" class="invalid-feedback">
          Este campo es obligatorio (ej: "2 a 5 jugadores").
        </div>
      </div>

      <div class="col mb-3">
        <label class="form-label">Duración *</label>
        <input
          v-model="localForm.duration"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': v$.duration.$error }"
        />
        <div v-if="v$.duration.$error" class="invalid-feedback">
          Este campo es obligatorio (ej: "20 minutos").
        </div>
      </div>
    </div>

    <div v-if="props.selectedGame?.cover" class="text-center mb-3">
      <label class="form-label">Portada actual:</label>
      <img
        :src="props.selectedGame.cover"
        class="rounded"
        width="96"        
      />
    </div>

    <ImageUploader v-model="localForm.cover" />
  </BaseModal>
</template>
