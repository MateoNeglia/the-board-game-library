<script setup>
import { computed } from 'vue';
import { useCartStore } from '@/stores/cartStore';
import { useRouter } from 'vue-router';

const cart = useCartStore();
const router = useRouter();

const count = computed(() => cart.count);

function openCart() {
  
  router.push('/cart');
}
</script>

<template>
  <button class="btn btn-outline-secondary position-relative" @click="openCart" title="Carrito">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-cart3" viewBox="0 0 16 16">
      <path d="M0 1.5A.5.5 0 0 1 .5 1h1a.5.5 0 0 1 .485.379L2.89 5H14.5a.5.5 0 0 1 .49.598l-1.5 7A.5.5 0 0 1 13 13H4a.5.5 0 0 1-.49-.402L1.61 2H.5a.5.5 0 0 1-.5-.5z"/>
      <path d="M5 12a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm7 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>
    </svg>

    <span v-if="count > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
      {{ count }}
    </span>
  </button>
</template>

<style scoped>
.btn { margin-left: .5rem; }
</style>
