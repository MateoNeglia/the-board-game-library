<script setup>
import { ref, computed, inject } from "vue";
import { useRouter } from "vue-router";
import { useGameCollection } from "@/composition/useGameCollection";
import useAuth from "@/composition/useAuth";
import ActionButton from "@/components/ActionButton/ActionButton.vue";
import { useCartStore } from "@/stores/cartStore";
import { AuthProvider } from "@/symbols/symbols.js";
import { getActiveRentedGameIds } from "@/services/rentalsService.js";
import { NotificationProvider } from "../symbols/symbols.js";
import { useGameActions } from "@/composition/useGameActions";


const router = useRouter();


const { game, loading, error } = useGameCollection();
const { addToCart, rentNow } = useGameActions();
const { user } = useAuth();
const cart = useCartStore();
const auth = inject(AuthProvider);
const { setStatus } = inject(NotificationProvider);
const rentedIds = ref([]);


const hasSubscription = computed(() => !!user.value?.subscriptionId);
const isLogged = computed(() => !!user.value.id);
const isAdmin = computed(() => user.value.isAdmin === true);
const userSubscription = computed(() => user.value.subscriptionTitle);
const userName = computed(() => user.value.displayName);

if (user && user.id) {
  getActiveRentedGameIds(user.id)
    .then((ids) => (rentedIds.value = ids))
    .catch(() => {});
}



const searchQuery = ref("");

const filteredGames = computed(() => {
  if (!game.value) return [];
  const q = searchQuery.value.toLowerCase();
  return game.value.filter((item) => item.name.toLowerCase().includes(q));
});




function guardRentAction() {
  if (!isLogged.value) return "/iniciar-sesion";
  if (!hasSubscription.value) return "/pricing";
  return null; 
}


function handleAddToCart(game) {
  const redirect = guardRentAction();
  if (redirect) return router.push(redirect);
  setStatus({
        type: "success",
        text: "Juego agregado al carrito.",
      });
  cart.addToCart(game, {});
}

function handleRentNow(game) {
  const redirect = guardRentAction();
  if (redirect) return router.push(redirect);

  cart.addToCart(game, {});

  router.push("/cart");
}

function goToGameDetails(id) {
  router.push(`/game/${id}`);
}
</script>

<template>
  <div class="container mt-4">
    
    <v-row class="justify-center">
      <v-col cols="12" md="8" lg="6">
        <v-text-field
          v-model="searchQuery"
          label="Buscar juego..."
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          clearable
        />
      </v-col>
    </v-row>

    
    <div
      v-if="loading"
      class="d-flex justify-center align-center"
      style="height: 200px"
    >
      <v-progress-circular indeterminate color="primary" size="64" />
    </div>

    <!-- ERROR -->
    <v-alert
      v-else-if="error"
      type="error"
      variant="tonal"
      border="start"
      prominent
      class="text-center"
    >
      Hubo un error al cargar los juegos. Intenta nuevamente.
    </v-alert>

    
    <v-card v-else-if="filteredGames.length > 0" class="pa-4">
      <v-list>
        <v-list-item
          v-for="item in filteredGames"
          :key="item.id"
          class="mb-2 game-item"
        >
    
          <div
            class="flex-grow-1 d-flex align-center"
            @click="goToGameDetails(item.id)"
            style="cursor: pointer;"
          >
            <v-avatar size="64" class="me-3">
              <v-img :src="item.cover || '/placeholder.png'" cover />
            </v-avatar>

            <v-list-item-title class="font-weight-bold text-primary">
              {{ item.name }}
            </v-list-item-title>
          </div>

          
          <template #append>
            <v-chip
              v-if="rentedIds.includes(item.id)"
              color="brown"
              class="ms-2 text-white"
            >
              Ya alquilado
            </v-chip>
            <ActionButton
              text="Agregar al carrito"
              color="accent"
              variant="vuetify"
              :full-width="false"
              class="me-2"
              @click.stop="addToCart(item)"
            />

            <ActionButton
              text="Rentar"
              color="primary"
              variant="vuetify"
              :full-width="false"
              @click.stop="rentNow(item)"
            />
        
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- NO RESULTS -->
    <p v-else class="text-center text-grey mt-6">
      No se encontraron juegos que coincidan con tu búsqueda.
    </p>
  </div>
</template>

<style scoped>
.game-item {
  border-bottom: 1px solid rgba(var(--bs-primary-rgb, 13, 110, 253), 0.35);
  padding-bottom: 8px;
  border-radius: 12px;
  transition: background-color 0.2s ease;
}
.game-item:hover {
  background-color: #f5f5f5;
}
@media (max-width: 768px) {
  .game-item {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}
</style>
