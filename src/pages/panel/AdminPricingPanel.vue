<script setup>
import { ref, onMounted, inject } from "vue";
import { NotificationProvider } from "../../symbols/symbols.js";
import ActionButton from "@/components/ActionButton/ActionButton.vue";
import { BIconPencil, BIconTrash } from "bootstrap-icons-vue";
import {
  getPricingCollection,
  createPricing,
  updatePricing,
  deletePricing,
} from "@/services/pricing-collection";
import CreatePricingModal from "../../components/modals/CreatePricingModal.vue";
import EditPricingModal from "../../components/modals/EditPricingModal.vue";
import ConfirmDeleteModal from "../../components/modals/ConfirmDeleteModal.vue";


const pricing = ref([]);
const isLoading = ref(true);
const error = ref("");


const createLoading = ref(false);
const editLoading = ref(false);
const deleteLoading = ref(false);


const openCreateDialog = ref(false);
const openEditDialog = ref(false);
const openDeleteDialog = ref(false);


const selectedItem = ref(null);


const notification = inject(NotificationProvider);
const { setStatus } = notification ?? { setStatus: () => {} };


async function loadPricing() {
  isLoading.value = true;
  error.value = "";
  try {
    pricing.value = await getPricingCollection();    
  } catch (err) {
    error.value = err.message || "Error loading pricing";
  } finally {
    isLoading.value = false;
  }
}


async function handleCreate(formData) {
  createLoading.value = true;
  try {
    await createPricing(formData);
    openCreateDialog.value = false;
    loadPricing();
    setStatus({ text: "Plan creado exitosamente", type: "success" });
  } catch (err) {
    error.value = err.message || "Error creating plan";
    setStatus({ text: error.value, type: "error" });
  } finally {
    createLoading.value = false;
  }
}


function openEdit(item) {
  selectedItem.value = item;
  openEditDialog.value = true;
}

async function handleEdit(formData) {
  editLoading.value = true;
  try {
    await updatePricing(selectedItem.value.id, formData);
    openEditDialog.value = false;
    loadPricing();
    setStatus({ text: "Plan actualizado exitosamente", type: "success" });
  } catch (err) {
    error.value = err.message || "Error updating plan";
    setStatus({ text: error.value, type: "error" });
  } finally {
    editLoading.value = false;
  }
}


function openDelete(item) {
  selectedItem.value = item;
  openDeleteDialog.value = true;
}

async function handleDelete() {
  deleteLoading.value = true;
  try {
    await deletePricing(selectedItem.value.id);
    openDeleteDialog.value = false;
    loadPricing();
    setStatus({ text: "Plan eliminado exitosamente", type: "success" });
  } catch (err) {
    error.value = err.message || "Error deleting plan";
    setStatus({ text: error.value, type: "error" });
  } finally {
    deleteLoading.value = false;
  }
}

onMounted(loadPricing);
</script>

<template>
  <div class="container py-10">
    <h1 class="text-h4 mb-6">Administración de Suscripciones</h1>
    
    <div v-if="error" class="alert alert-danger alert-dismissible fade show mb-3">
      {{ error }}
      <button type="button" class="btn-close" @click="error = ''"></button>
    </div>
    
    <div class="mb-3 d-flex flex-row flex-nowrap gap-2">
      <ActionButton text="Volver al panel de usuarios" color="primary" variant="vuetify" @click="$router.push('/admin')" />
      <ActionButton text="Panel de Juegos" color="info" variant="vuetify" @click="$router.push('/admin/game-control')" />
      <ActionButton text="Mensajes de Soporte" color="brown" variant="vuetify" @click="$router.push('/admin/support')" />
    </div>
    <div class="mb-3">
      <ActionButton text="Agregar Nuevo Plan" color="accent" variant="vuetify" @click="openCreateDialog = true" />
    </div>
    
    <div class="table-responsive">
      <table class="table table-striped table-hover align-middle table-sm">
        <thead>
          <tr>
            <th>Título</th>
            <th>Precio</th>
            <th>Periodo</th>
            <th>Features</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="isLoading">
            <td colspan="5" class="text-center">Cargando planes...</td>
          </tr>
          <tr v-else-if="pricing.length === 0">
            <td colspan="5" class="text-center">No hay planes creados.</td>
          </tr>
          <tr v-for="item in pricing" :key="item.id">
            <td>{{ item.title }}</td>
            <td>{{ item.price }} USD</td>
            <td>{{ item.billingPeriod }}</td>
            <td>
              <ul class="mb-0 small">
                <li v-for="(feat, index) in item.features" :key="index">{{ feat }}</li>
              </ul>
            </td>
            <td>
              <button class="btn btn-sm btn-outline-primary me-1" @click="openEdit(item)">
                <BIconPencil />
              </button>
              <button class="btn btn-sm btn-outline-danger" @click="openDelete(item)">
                <BIconTrash />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <CreatePricingModal
      v-model="openCreateDialog"
      :loading="createLoading"
      @confirm="handleCreate"      
    />

    <EditPricingModal
      v-model="openEditDialog"
      :loading="editLoading"
      :initialData="selectedItem"
      @confirm="handleEdit"
    />

    <ConfirmDeleteModal
      v-model="openDeleteDialog"
      :message="`¿Estás seguro de eliminar el plan <strong>${selectedItem?.title}</strong>?`"
      @confirm="handleDelete"
    />
  </div>
</template>