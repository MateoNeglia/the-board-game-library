<script setup>
import { ref, watch, inject } from "vue";
import { createPricing, updatePricing } from "@/services/pricing-collection";
import { NotificationProvider } from "@/symbols/symbols";

const props = defineProps({
  item: { type: Object, default: null }
});

const emit = defineEmits(["close"]);
const { setStatus } = inject(NotificationProvider);

const emptyForm = () => ({
  title: "",
  description: "",
  price: 0,
  billingPeriod: "month",
  features: [],
  created_at: new Date(),
});

const form = ref(emptyForm());
const featureInput = ref("");

watch(
  () => props.item,
  (newItem) => {
    form.value = newItem ? { ...newItem } : emptyForm();
  },
  { immediate: true }
);

const addFeature = () => {
  if (featureInput.value && !form.value.features.includes(featureInput.value)) {
    form.value.features.push(featureInput.value);
    featureInput.value = "";
  }
};

const removeFeature = (feature) => {
  form.value.features = form.value.features.filter(f => f !== feature);
};

const savePricing = async () => {
  try {
    if (form.value.id) {
      const { id, created_at, ...payload } = form.value;
      await updatePricing(id, payload);
      setStatus({ type: "success", text: "Plan actualizado." });
    } else {
      await createPricing(form.value);
      setStatus({ type: "success", text: "Plan creado correctamente." });
    }

    emit("close");
  } catch (e) {
    console.error(e);
    setStatus({ type: "error", text: "Error al guardar el plan." });
  }
};
</script>

<template>
  <v-form @submit.prevent="savePricing">
    <v-text-field
      v-model="form.title"
      label="Título"
      required
    />

    <v-textarea
      v-model="form.description"
      label="Descripción"
    />

    <v-text-field
      v-model.number="form.price"
      label="Precio (USD)"
      type="number"
      required
    />

    <v-select
      v-model="form.billingPeriod"
      :items="['month', '6months', 'year']"
      label="Periodo de Facturación"
      required
    />

    <v-text-field
      v-model="featureInput"
      label="Añadir característica"
      append-icon="mdi-plus"
      @click:append="addFeature"
      @keydown.enter.prevent="addFeature"
    />

    <v-chip-group>
      <v-chip
        v-for="(feature, index) in form.features"
        :key="index"
        closable
        @click:close="removeFeature(feature)"
      >
        {{ feature }}
      </v-chip>
    </v-chip-group>

    <v-card-actions>
      <v-spacer />
      <v-btn variant="text" @click="emit('close')">Cancelar</v-btn>
      <v-btn variant="text" type="submit">Guardar</v-btn>
    </v-card-actions>
  </v-form>
</template>
