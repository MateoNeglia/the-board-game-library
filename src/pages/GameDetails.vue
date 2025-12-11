<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getGameById } from "../services/game-collection.js";
import ActionButton from "../components/ActionButton/ActionButton.vue";
import { useGameActions } from "@/composition/useGameActions";


const route = useRoute();
const router = useRouter();
const { addToCart, rentNow } = useGameActions();

const game = ref(null);
const loading = ref(true);
const error = ref("");

async function load() {
  loading.value = true;
  error.value = "";
  try {
    const data = await getGameById(route.params.id);
    if (!data) {
      error.value = "Juego no encontrado";
    } else {
      game.value = data;
    }
  } catch (err) {
    error.value = err.message || "Error cargando juego";
  } finally {
    loading.value = false;
  }
}

function goBack() {
  router.push("/catalogo");
}

onMounted(load);
</script>

<template>
  <v-container class="py-6 ">
    <v-row class="justify-center">
      <v-col cols="12" md="10" lg="8">
        <div v-if="loading" class="d-flex justify-center align-center" style="height: 220px;">
          <v-progress-circular indeterminate color="primary" size="64" />
        </div>

        <v-alert v-else-if="error" type="error" variant="tonal" class="mb-4">
          {{ error }}
        </v-alert>

        <v-card v-else class="p-4">
          <v-row class="g-0">
            <v-col cols="12" md="5" class="pa-4 d-flex align-center justify-center">
              <v-img :src="game.cover || '/placeholder.png'" :alt="'Portada de ' + game.name" max-width="360" width="100%" cover />
            </v-col>
            <v-col cols="12" md="7" class="pa-4">
              <h1 class="text-h5 text-primary mb-2">{{ game.name }}</h1>
              <p class="text-body-1 mb-4">{{ game.description || 'Sin descripción' }}</p>

              <v-divider class="mb-4" />

              <div class="d-flex flex-wrap gap-3 mb-4">
                <div class="badge-item">
                  <strong>Jugadores:</strong>
                  <span>{{ game.player_count ?? '-' }}</span>
                </div>
                <div class="badge-item">
                  <strong>Duración:</strong>
                  <span>{{ game.duration ? game.duration + ' min' : '-' }}</span>
                </div>
              </div>

              <div class="d-flex gap-2">
                <ActionButton
                  text="Agregar al carrito"
                  color="accent"
                  variant="vuetify"
                  :full-width="false"
                  @click="addToCart(game)"
                />

                <ActionButton
                  text="Rentar"
                  color="primary"
                  variant="vuetify"
                  :full-width="false"
                  @click="rentNow(game)"
                />

                <ActionButton
                  text="Volver"
                  color="info"
                  variant="vuetify"
                  :full-width="false"
                  @click="goBack"
                />
              </div>

            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.badge-item {
  display: inline-flex;
  gap: 8px;
  align-items: center;
}
</style>