<script setup>
import { ref, onMounted, inject } from "vue";
import { useRouter } from "vue-router";

import ActionButton from "@/components/ActionButton/ActionButton.vue";
import LoaderSpinner  from "../../components/LoaderSpinner/LoaderSpinner.vue";
import { BIconPencil, BIconTrash } from "bootstrap-icons-vue";


import {
  getAllUserProfiles,
  createUserProfile,
  updateUserProfile,
  deleteUserProfile,
} from "@/services/user-profiles";
import { uploadFile } from '../../services/storage.js';
import { extensionFromMIME } from '../../helpers/strings.js';


import CreateUserModal from "../../components/modals/CreateUserModal.vue";
import EditUserModal from "../../components/modals/EditUserModal.vue";
import ConfirmDeleteModal from "../../components/modals/ConfirmDeleteModal.vue";


import { NotificationProvider } from "../../symbols/symbols.js";

const router = useRouter();


const users = ref([]);
const isLoading = ref(true);
const error = ref("");


const createLoading = ref(false);
const editLoading = ref(false);
const deleteLoading = ref(false);

const page = ref(1);
const totalPages = ref(1);
const totalUsers = ref(0);


const openCreateDialog = ref(false);
const openEditDialog = ref(false);
const openDeleteDialog = ref(false);


const createForm = ref({
  username: "",
  email: "",
  password: "",
  passwordConfirm: "",
  role: "user",
});

const editForm = ref({
  username: "",
  email: "",
  role: "user",
  photoURL: "",
});

const selectedUser = ref(null);


const notification = inject(NotificationProvider);
const { setStatus } = notification ?? { setStatus: () => {} };


async function loadUsers() {
  isLoading.value = true;
  error.value = "";
  try {
    const list = await getAllUserProfiles();
    users.value = list;
    totalUsers.value = list.length;
    totalPages.value = 1;
  } catch (err) {
    error.value = err.message || "Error loading users";
  } finally {
    isLoading.value = false;
  }
}

function handlePageChange(p) {
  page.value = p;
  loadUsers();
}


async function handleCreateUser(payload, file) {
  createLoading.value = true;
  try {
    if (payload.password !== payload.passwordConfirm) {
      error.value = "Passwords do not match";
      setStatus({ text: "Las contraseñas no coinciden", type: "error" });
      return;
    }

    let photoURL = null;


    if (file) {
      const ext = extensionFromMIME(file.type) || "jpg";
      const path = `images/profiles/${Date.now()}.${ext}`;
      photoURL = await uploadFile(path, file);
    }

    await createUserProfile({
      email: payload.email,
      displayName: payload.username,
      photoURL,
      role: payload.role,
    });

    openCreateDialog.value = false;
    loadUsers();
    setStatus({ text: "Usuario creado exitosamente", type: "success" });
  } catch (err) {
    error.value = err.message || "Error creating user";
    setStatus({ text: error.value, type: "error" });
  } finally {
    createLoading.value = false;
  }
}




function openEdit(user) {
  selectedUser.value = user;
  editForm.value = {
    username: user.displayName || "",
    email: user.email || "",
    role: user.role || "user",
    photoURL: user.photoURL || "",
  };
  openEditDialog.value = true;
}

async function handleEditUser(payload, file) {
  editLoading.value = true;
  try {
    let photoURL = payload.photoURL;
    
    if (file) {
      const ext = extensionFromMIME(file.type) || "jpg";
      const path = `images/profiles/${Date.now()}.${ext}`;
      photoURL = await uploadFile(path, file);
    }
    
    await updateUserProfile(selectedUser.value.id, {
      displayName: payload.username,
      email: payload.email,
      role: payload.role,
      photoURL,
    });

    openEditDialog.value = false;
    selectedUser.value = null;
    loadUsers();
    setStatus({ text: "Usuario actualizado exitosamente", type: "success" });
  } catch (err) {
    error.value = err.message || "Error updating user";
    setStatus({ text: error.value, type: "error" });
  } finally {
    editLoading.value = false;
  }
}



function openDelete(user) {
  selectedUser.value = user;
  openDeleteDialog.value = true;
}

async function handleDeleteUser() {
  deleteLoading.value = true;
  try {
    await deleteUserProfile(selectedUser.value.id);
    openDeleteDialog.value = false;
    selectedUser.value = null;
    loadUsers();
    setStatus({ text: "Usuario eliminado exitosamente", type: "success" });
  } catch (err) {
    error.value = err.message || "Error deleting user";
    setStatus({ text: error.value, type: "error" });
  } finally {
    deleteLoading.value = false;
  }
}

onMounted(() => {
  loadUsers();
});
</script>

<template>
  <section class="main-control-panel p-3">
    <h4 class="mb-3">Admin Control Panel</h4>

    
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
        text="Mensajes de Soporte"
        color="primary"
        variant="vuetify"
        @click="router.push('/admin/support')"
      />
      <ActionButton
        text="Panel de juegos"
        color="info"
        variant="vuetify"
        @click="router.push('/admin/game-control')"
      />
      <ActionButton
        text="Panel de Suscripciones"
        color="brown"
        variant="vuetify"
        @click="router.push('/admin/pricing')"
      />
    </div>

    <div class="mb-3">
      <ActionButton
        text="Crear nuevo usuario"
        color="accent"
        variant="vuetify"
        :loading="createLoading"
        @click="openCreateDialog = true"
      />
    </div>

    
    <div class="table-responsive">
      <table
        class="table table-striped table-hover align-middle table-sm"
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Avatar</th>
            <th>Suscripción</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="isLoading">
            <td colspan="7" class="text-center">
              <LoaderSpinner color="primary" class="text-center"/>
              Cargando...
            </td>
            
          </tr>

          <tr v-else-if="users.length === 0">
            <td colspan="7" class="text-center">No hay usuarios.</td>
          </tr>

          <tr v-for="user in users" :key="user.id">
            <td>{{ user.id }}</td>

            <td>{{ user.displayName || "Sin nombre" }}</td>

            <td>{{ user.email }}</td>

            <td
              :class="user.isAdmin ? 'text-primary fw-bold' : 'text-brown'"
            >
              {{ user.isAdmin ? "admin" : "user" }}
            </td>

            <td>
              <img
                :src="user.photoURL || '/default-avatar.svg'"
                class="rounded-circle"
                width="40"
                height="40"
              />
            </td>

            <td>
              <v-chip
                :color="user.subscriptionId ? 'primary' : 'brown'"
                class="text-white"
              >
                {{ user.subscriptionTitle || "Sin suscripción" }}
              </v-chip>
            </td>

            <td>
              <button
                class="btn btn-sm btn-outline-primary me-1"
                @click="openEdit(user)"
              >
                <BIconPencil />
              </button>

              <button
                class="btn btn-sm btn-outline-danger"
                @click="openDelete(user)"
              >
                <BIconTrash />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>


    <nav
      v-if="totalPages > 1"
      class="d-flex justify-content-center mt-2"
    >
      <ul class="pagination pagination-sm">
        <li
          v-for="p in totalPages"
          :key="p"
          class="page-item"
          :class="{ active: p === page }"
        >
          <button class="page-link" @click="handlePageChange(p)">
            {{ p }}
          </button>
        </li>
      </ul>
    </nav>

    <p class="text-center mt-2 mb-0">
      Mostrando {{ users.length }} de {{ totalUsers }} usuarios
    </p>


    <CreateUserModal
      v-model="openCreateDialog"
      :form="createForm"
      :loading="createLoading"
      @submit="handleCreateUser"
    />

    <EditUserModal
      v-model="openEditDialog"
      :form="editForm"
      :user="selectedUser"
      :loading="editLoading"
      @submit="handleEditUser"
    />

    <ConfirmDeleteModal
      v-model="openDeleteDialog"
      :user="selectedUser"
      :loading="deleteLoading"
      @confirm="handleDeleteUser"
    />
  </section>
</template>

<style scoped>
.main-control-panel {
  max-width: 1200px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .table-responsive {
    width: 90vw;
  }
}

</style>
