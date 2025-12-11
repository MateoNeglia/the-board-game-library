<script setup>
import { ref, onMounted, inject } from "vue";
import { useRoute, useRouter } from "vue-router";
import { AuthProvider, NotificationProvider } from "../symbols/symbols";
import { confirmSubscription as confirmUserSubscription } from "../services/auth.js";
import { getPricingById } from "../services/pricing-collection.js";

const route = useRoute();
const router = useRouter();
const { user } = inject(AuthProvider);
const { setStatus } = inject(NotificationProvider);

const plan = ref(null);
const loading = ref(false);

onMounted(async () => {
  const data = await getPricingById(route.params.id);
  if (data) {
    plan.value = data;
  }
});

async function confirmSubscription() {
  loading.value = true;
  const userId = user?.id ?? user?.value?.id;

  if (!userId) {
    console.warn("No se encontró user.id");
    loading.value = false;
    return;
  }

  await confirmUserSubscription(plan.value);

  setStatus({
    type: "success",
    text: `Te suscribiste al plan ${plan.value.title} 🎉`,
  });

  router.push("/");
  loading.value = false;
}
</script>

<template>
  <div class="container py-10" v-if="plan">
    <h1 class="text-h5 text-center mb-4">Confirmar Suscripción</h1>

    <v-card class="mx-auto" max-width="420" elevation="6">
      <v-card-text>
        <h2 class="text-h6">{{ plan.title }}</h2>
        <p class="text-body-2 mt-2">{{ plan.description }}</p>

        <div class="mt-4">
          <strong>{{ plan.price }} USD</strong>
          · por {{ plan.billingPeriod }}
        </div>
      </v-card-text>

      <v-card-actions>
        <v-btn block color="primary" @click="confirmSubscription" :loading="loading" :disabled="loading">
          Confirmar suscripción
        </v-btn>
      </v-card-actions>
    </v-card>
  </div>
</template>

<style scoped>
</style>