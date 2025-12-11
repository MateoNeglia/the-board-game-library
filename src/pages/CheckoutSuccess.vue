<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getPricingById } from "../services/pricing-collection.js";
import ActionButton from "../components/ActionButton/ActionButton.vue";

const route = useRoute();
const router = useRouter();
const plan = ref(null);

onMounted(async () => {
  const id = route.query.id;
  if (!id) return;
  try {
    plan.value = await getPricingById(id);
  } catch {}
});

function goHome() {
  router.push("/");
}

function goPricing() {
  router.push("/pricing");
}
</script>

<template>
  <v-container class="py-6 text-center">
    <v-row class="justify-center">
      <v-col cols="12" md="8" lg="6">
        <v-card class="pa-6">
          <h1 class="text-h5 mb-2">Pago exitoso</h1>
          <p class="mb-4">Tu suscripción está activa<span v-if="plan">: {{ plan.title }}</span>.</p>
          <div class="d-flex justify-center gap-2">
            <ActionButton text="Ir al inicio" color="primary" variant="vuetify" :full-width="false" @click="goHome" />
            <ActionButton text="Ver planes" color="info" variant="vuetify" :full-width="false" @click="goPricing" />
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
</style>