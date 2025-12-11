<script setup>
import { ref, onMounted, inject } from 'vue';
import { useRouter } from 'vue-router';

import ActionButton from '../../components/ActionButton/ActionButton.vue';
import { BIconPencil, BIconTrash } from 'bootstrap-icons-vue';


import { getGamesCollection, createGame, updateGame, deleteGame } from '../../services/game-collection.js';
import { uploadFile } from '../../services/storage.js';


import { extensionFromMIME } from '../../helpers/strings.js';


import CreateGameModal from '../../components/modals/CreateGameModal.vue';
import EditGameModal from '../../components/modals/EditGameModal.vue';
import DeleteGameModal from '../../components/modals/ConfirmDeleteModal.vue';


import { NotificationProvider } from '../../symbols/symbols.js';

const router = useRouter();


const games = ref([]);
const isLoading = ref(true);
const error = ref('');


const openCreateDialog = ref(false);
const openEditDialog = ref(false);
const openDeleteDialog = ref(false);


const isCreating = ref(false);
const isEditing = ref(false);
const isDeleting = ref(false);


const selectedGame = ref(null);


const notification = inject(NotificationProvider);
const { setStatus } = notification ?? { setStatus: () => {} };

async function loadGames() {
  isLoading.value = true;
  error.value = '';

  try {
    games.value = await getGamesCollection();
  } catch (err) {
    error.value = err.message || "Error cargando juegos";
  } finally {
    isLoading.value = false;
  }
}


function onOpenEdit(game) {
  selectedGame.value = game;
  openEditDialog.value = true;
}


function onOpenDelete(game) {
  selectedGame.value = game;
  openDeleteDialog.value = true;
}


async function handleCreateGame(form, file) {
  isCreating.value = true;
  try {
    let coverUrl = '';

    if (file) {
      const ext = extensionFromMIME(file.type) || 'jpg';
      const path = `images/games/${Date.now()}.${ext}`;
      coverUrl = await uploadFile(path, file);
    }

    await createGame({ ...form, cover: coverUrl });

    setStatus({ type: "success", text: "Juego creado correctamente." });
    openCreateDialog.value = false;
    await loadGames();
  } catch (err) {
    setStatus({ type: "danger", text: err.message });
  } finally {
    isCreating.value = false;
  }
}



async function handleEditGame(form, file) {
  isEditing.value = true;
  try {
    let coverUrl = form.cover;

    if (file) {
      const ext = extensionFromMIME(file.type) || 'jpg';
      const path = `images/games/${Date.now()}.${ext}`;
      coverUrl = await uploadFile(path, file);
    }

    await updateGame(selectedGame.value.id, { ...form, cover: coverUrl });

    setStatus({ type: "success", text: "Juego actualizado correctamente." });
    openEditDialog.value = false;
    selectedGame.value = null;
    await loadGames();
  } catch (err) {
    setStatus({ type: "danger", text: err.message });
  } finally {
    isEditing.value = false;
  }
}



async function handleDeleteGame() {
  isDeleting.value = true;
  try {
    await deleteGame(selectedGame.value.id);

    openDeleteDialog.value = false;
    selectedGame.value = null;

    await loadGames();
    setStatus({ type: 'success', text: 'Juego eliminado correctamente.' });
  } catch (err) {
    setStatus({ type: 'danger', text: err.message });
  } finally {
    isDeleting.value = false; 
  }
}

onMounted(loadGames);
</script>

<template>
  <section class="main-control-panel p-3">
    <h4 class="mb-3">Game Control Panel</h4>


    <div
      v-if="error"
      class="alert alert-danger alert-dismissible fade show mb-3"
      role="alert"
    >
      {{ error }}
      <button type="button" class="btn-close" @click="error = ''"></button>
    </div>


    <div class="mb-3 d-flex flex-row flex-nowrap gap-2">
      <ActionButton
        text="Volver al panel de usuarios"
        color="primary"
        variant="vuetify"
        @click="$router.push('/admin')"
      />
      <ActionButton
        text="Panel de Suscripciones"
        color="info"
        variant="vuetify"
        @click="$router.push('/admin/pricing')"
      />
      <ActionButton
        text="Mensajes de Soporte"
        color="brown"
        variant="vuetify"
        @click="$router.push('/admin/support')"
      />
    </div>


    <div class="mb-3">
      <ActionButton
        text="Crear nuevo juego"
        color="accent"
        variant="vuetify"
        @click="openCreateDialog = true"
      />
    </div>


    <div class="table-responsive">
      <table class="table table-striped table-hover align-middle table-sm">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Portada</th>
            <th>Jugadores</th>
            <th>Duración</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="isLoading">
            <td colspan="7" class="text-center">Cargando...</td>
          </tr>

          <tr v-else-if="games.length === 0">
            <td colspan="7" class="text-center">No hay juegos.</td>
          </tr>

          <tr v-for="game in games" :key="game.id">
            <td>{{ game.id }}</td>
            <td>{{ game.name }}</td>
            <td class="text-truncate" style="max-width: 20rem;">{{ game.description }}</td>

            <td>
              <img
                v-if="game.cover"
                :src="game.cover"
                alt="Cover"
                class="rounded"
                width="56"
                height="56"
              />
              <span v-else>Sin portada</span>
            </td>

            <td>{{ game.player_count ?? "-" }}</td>
            <td>{{ game.duration ?? "-" }}</td>

            <td>
              <button class="btn btn-sm btn-outline-primary me-1" @click="onOpenEdit(game)">
                <BIconPencil />
              </button>

              <button class="btn btn-sm btn-outline-danger" @click="onOpenDelete(game)">
                <BIconTrash />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>


    <CreateGameModal
      v-model="openCreateDialog"
      :loading="isCreating"
      @submit="handleCreateGame"
    />

    <EditGameModal
      v-model="openEditDialog"
      :selectedGame="selectedGame"
      :loading="isEditing"
      :form="selectedGame"
      @submit="handleEditGame"
    />


    <DeleteGameModal
      v-model="openDeleteDialog"      
      :game="selectedGame"
      :loading="isDeleting"
      @confirm="handleDeleteGame"
    />
  </section>
</template>

<style scoped>
.main-control-panel {
  max-width: 1200px;
  margin: 0 auto;
}

.text-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .table-responsive {
    width: 90vw;
  }
}
</style>
