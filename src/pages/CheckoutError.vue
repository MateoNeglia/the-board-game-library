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

function tryAgain() {
  const id = route.query.id;
  if (id) router.push(`/checkout/${id}`);
  else router.push("/pricing");
}

function goHome() {
  router.push("/");
}
</script>

<template>
  <v-container class="py-6 text-center">
    <v-row class="justify-center">
      <v-col cols="12" md="8" lg="6">
        <v-card class="pa-6">
          <h1 class="text-h5 mb-2">Pago fallido</h1>
          <p class="mb-4">No se pudo completar la suscripción<span v-if="plan">: {{ plan.title }}</span>.</p>
          <div class="d-flex justify-center gap-2">
            <ActionButton text="Intentar de nuevo" color="primary" variant="vuetify" :full-width="false" @click="tryAgain" />
            <ActionButton text="Ir al inicio" color="info" variant="vuetify" :full-width="false" @click="goHome" />
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
</style>