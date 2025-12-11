<template>
  <section class="main-support-inbox p-3">
    <h4 class="mb-3">Mensajes de Soporte (Admin)</h4>
    <div class="mb-3 d-flex flex-row flex-nowrap gap-2">
      
      <ActionButton text="Panel de Usuarios" color="primary" variant="vuetify" @click="$router.push('/admin')" />
      <ActionButton text="Panel de juegos" color="info" variant="vuetify" @click="$router.push('/admin/game-control')" />
      <ActionButton text="Panel de Suscripciones" color="brown" variant="vuetify" @click="$router.push('/admin/pricing')" />
    </div>
    <!-- Alert error -->
    <div v-if="error" class="alert alert-danger alert-dismissible fade show mb-3" role="alert">
      {{ error }}
      <button type="button" class="btn-close" @click="error = ''" aria-label="Close"></button>
    </div>

    <div class="mb-3">
      <div class="card">
        <div class="card-header d-flex justify-content-between align-items-center">
          <strong>Inbox de Soporte</strong>
          <small v-if="supportThreads.length === 0" class="text-muted">Sin consultas por ahora</small>
        </div>
        <ul class="list-group list-group-flush" v-if="supportThreads.length > 0">
          <li class="list-group-item d-flex justify-content-between align-items-center" v-for="thread in supportThreads" :key="thread.id">
            <div class="me-2">
              <div class="fw-semibold">{{ thread.userName || thread.userId }}</div>
              <div class="text-muted small">{{ thread.last_message || 'Sin mensajes' }}</div>
            </div>
            <ActionButton
              text="Abrir"
              color="primary"
              variant="vuetify"
              :full-width="false"
              :loading="loading"
              @click="$router.push(`/admin/support/${thread.id}`)"
            />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { listSupportThreads, subscribeToSupportThreads } from '../../services/support-chat.js';
import ActionButton from '../../components/ActionButton/ActionButton.vue';

const supportThreads = ref([]);
const error = ref('');
let unsubscribeSupport = null;

async function init() {
  try {
    supportThreads.value = await listSupportThreads();
    unsubscribeSupport = subscribeToSupportThreads((threads) => {
      supportThreads.value = threads;
    });
  } catch (err) {
    error.value = err.message || 'Error cargando hilos de soporte';
  }
}

onMounted(init);
onUnmounted(() => {
  if (typeof unsubscribeSupport === 'function') {
    unsubscribeSupport();
  }
});
</script>

<style scoped>
.main-support-inbox {
  max-width: 900px;
  margin: 0 auto;
}
</style>