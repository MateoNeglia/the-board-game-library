<script setup>
import { computed } from 'vue';
import { useCartStore } from '@/stores/cartStore';
import { useRouter } from 'vue-router';
import { inject } from 'vue';
import { AuthProvider } from '@/symbols/symbols.js';
import ActionButton from '@/components/ActionButton/ActionButton.vue';

const cart = useCartStore();
const router = useRouter();
const auth = inject(AuthProvider);
const user = auth?.user ?? null;

function onChangeDays(item, v) {
  const days = Number(v) || 1;
  cart.updateDays(item.game.id, days);
}

async function onConfirm() {
  if (!user || !user.id) {
    router.push('/iniciar-sesion');
    return;
  }
  try {
    const created = await cart.checkout(user);
    // navigate to a confirmation page or rentals list
    router.push('/cart/confirmation');
  } catch (err) {
    alert(err.message || 'Error realizando la renta');
  }
}


</script>

<template>
  <div class="container mt-4">
    <h3>Tu carrito</h3>

    <div v-if="cart.count === 0" class="alert alert-info">Tu carrito está vacío.</div>

    <div v-else class="card p-3">
      <div v-for="it in cart.items" :key="it.game.id" class="row align-items-center mb-3">
        <div class="col-auto">
          <img :src="it.game.cover || '/placeholder.png'" width="80" height="80" class="rounded" />
        </div>
        <div class="col">
          <h5>{{ it.game.name }}</h5>
          <p class="mb-1 small text-muted">{{ it.game.player_count }} jugadores • {{ it.game.duration }} min</p>          
        </div>
        <div class="col-auto text-end">          
          <button class="btn btn-link text-danger btn-sm" @click="cart.removeFromCart(it.game.id)">Eliminar</button>
        </div>
      </div>

      <hr />      

      <div class="d-flex gap-2 mt-3">
        <ActionButton text="Limpiar carrito" color="brown" variant="vuetify" :full-width="false" @click="cart.clearCart" />
        <ActionButton text="Seguir buscando" color="primary" variant="vuetify" :full-width="false" @click="router.push('/catalogo')" />
        <ActionButton text="Confirmar renta" color="info" variant="vuetify" :full-width="false" @click="router.push('/catalogo')" />                
      </div>
    </div>
  </div>
</template>
