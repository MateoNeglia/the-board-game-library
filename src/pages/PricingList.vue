<script setup>
import { ref, inject, onMounted } from "vue";
import { useRouter } from "vue-router";
import { usePricingCollection } from "@/composition/usePricingCollection";
import ActionButton from "@/components/ActionButton/ActionButton.vue";
import { AuthProvider } from "../symbols/symbols";

const router = useRouter();
const { pricing, loading, error, loadPricing } = usePricingCollection();
const { user } = inject(AuthProvider);


const recommendedPlan = ref(null);


onMounted(async () => {
  await loadPricing();


  if (pricing.value.length > 0) {

    recommendedPlan.value = pricing.value.reduce((prev, curr) =>
      prev.price > curr.price ? prev : curr
    ).id;
  }
});


const billingLabel = (period) => {
  switch (period) {
    case "month":
      return "mes";
    case "6months":
      return "6 meses";
    case "year":
      return "año";
    default:
      return "periodo";
  }
};
</script>

<template>
  <div class="py-10 container">
    <div class="text-center mb-8">
      <h1 class="text-h4 font-weight-bold mb-2">Planes de Suscripción</h1>
      <p class="text-medium-emphasis">
        ¡Elige el plan que mejor se adapte a tu forma de jugar!
      </p>
    </div>


    <v-row v-if="loading" dense justify="center">
      <v-col cols="12" sm="6" md="4" v-for="n in 3" :key="n">
        <v-skeleton-loader
          type="card, list-item-two-line"
          elevation="4"
          class="mx-auto"
          max-width="380"
        />
      </v-col>
    </v-row>

    
    <div v-if="error && !loading" class="text-center text-error mt-6">
      {{ error }}
    </div>

    
    <template v-if="!loading && pricing && pricing.length > 0">
      <v-row align="stretch" justify="center" dense>
        <v-col
          v-for="item in pricing"
          :key="item.id"
          cols="12"
          sm="6"
          md="4"
          class="d-flex"
        >
          <v-card
            class="pricing-card mx-auto d-flex flex-column justify-space-between"
            :class="{ recommended: item.id === recommendedPlan }"
            elevation="6"
            max-width="380"
          >
            <v-card-item>
              <div class="text-center">
                
                <v-chip
                  v-if="item.id === recommendedPlan"
                  color="primary"
                  text-color="white"
                  label
                  size="small"
                  class="mb-3"
                >
                  Recomendado
                </v-chip>

                <v-card-title class="text-h5 font-weight-bold">
                  {{ item.title }}
                </v-card-title>

                <v-card-subtitle class="text-h6 mt-2">
                  <span class="font-weight-bold">{{ item.price }} USD</span>
                  <span class="text-medium-emphasis">
                    / {{ billingLabel(item.billingPeriod) }}
                  </span>
                </v-card-subtitle>
              </div>

              <v-divider class="my-4" />

              <v-card-text class="text-body-2 text-medium-emphasis text-center px-6">
                {{ item.description }}
              </v-card-text>

              <v-divider class="my-4" />

              <v-list
                v-if="item.features && item.features.length"
                density="compact"
                class="text-body-2"
                :class="{ recommended: item.id === recommendedPlan }"
              >
                <v-list-item
                  v-for="(feature, fIndex) in item.features"
                  :key="fIndex"
                  prepend-icon="mdi-check-circle-outline"
                >
                  <v-list-item-title>{{ feature }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-card-item>

            
            <v-card-actions class="justify-center pb-5">
              <ActionButton
                :text="
                  user?.subscriptionId === item.id
                    ? 'Tu Plan Actual'
                    : 'Suscribirme'
                "
                color="primary"
                variant="vuetify"
                :full-width="true"
                :disabled="user?.subscriptionId === item.id"
                @click="router.push(`/checkout/${item.id}`)"
              />
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </template>

    
    <p v-else-if="!loading" class="text-center text-grey mt-10">
      Aún no hay productos disponibles.
    </p>
  </div>
</template>

<style scoped>
.pricing-card {
  border-radius: 16px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.pricing-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.recommended {
  border: 2px solid var(--v-theme-primary);
  background-color: var(--color-accent-terracotta);
}
</style>
