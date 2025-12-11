<script setup>
import { ref, computed, watch } from 'vue';
import { useCartStore } from '@/stores/cartStore';
import ActionButton from '@/components/ActionButton/ActionButton.vue';
import { useRouter } from 'vue-router';
import { inject } from 'vue';
import { AuthProvider } from '@/symbols/symbols.js';

const props = defineProps({
  modelValue: Boolean
});
const emit = defineEmits(['update:modelValue']);

const open = ref(!!props.modelValue);
watch(() => props.modelValue, v => open.value = !!v);

watch(open, (v) => emit('update:modelValue', v));

const cart = useCartStore();
const router = useRouter();
const auth = inject(AuthProvider);
const user = auth?.user ?? null;

function gotoCartPage() {
  emit('update:modelValue', false);
  router.push('/cart');
}

async function confirmCheckout() {
  if (!user || !user.id) {
    
    router.push('/iniciar-sesion');
    return;
  }
  try {
    const rental = await cart.checkout(user);
    
    router.push('/cart/confirmation');
  } catch (err) {
    
    alert(err.message || 'Error en el checkout');
  }
}
</script>

<template>
  <div v-if="open" class="cart-drawer">
    <div class="drawer-header d-flex justify-content-between align-items-center p-3 border-bottom">
      <h5 class="m-0">Carrito ({{ cart.count }})</h5>
      <button class="btn-close" @click="open = false"></button>
    </div>

    <div class="drawer-body p-3">
      <div v-if="cart.count === 0" class="text-center py-4">Tu carrito está vacío.</div>

      <div v-else>
        <div v-for="it in cart.items" :key="it.game.id" class="d-flex align-items-center mb-3">
          <img :src="it.game.cover || '/placeholder.png'" width="64" height="64" class="rounded me-2" />
          <div class="flex-fill">
            <div class="fw-bold">{{ it.game.name }}</div>
            <div class="small">Precio por día: {{ it.pricePerDay }}</div>
            <div class="mt-1 d-flex gap-2 align-items-center">
              <label class="small mb-0">Días</label>
              <input type="number" v-model.number="it.days" min="1" class="form-control form-control-sm w-25" />
            </div>
          </div>
          <div class="text-end">
            <div class="fw-bold">{{ (it.pricePerDay * it.days).toLocaleString() }}</div>
            <button class="btn btn-sm btn-link text-danger" @click="cart.removeFromCart(it.game.id)">Eliminar</button>
          </div>
        </div>

        <hr />

        <div class="d-flex justify-content-between align-items-center">
          <div>Total</div>
          <div class="fw-bold">{{ cart.subtotal.toLocaleString() }}</div>
        </div>
      </div>
    </div>

    <div class="drawer-footer p-3 border-top d-flex gap-2">
      <ActionButton text="Ver carrito" color="warmgray" variant="vuetify" @click="gotoCartPage" :full-width="true" />
      <ActionButton :loading="cart.isProcessing" text="Confirmar renta" color="primary" variant="vuetify" @click="confirmCheckout" :full-width="true" />
    </div>
  </div>
</template>

<style scoped>
.cart-drawer {
  position: fixed;
  right: 0;
  top: 0;
  height: 100vh;
  width: 420px;
  background: white;
  box-shadow: -12px 0 24px rgba(0,0,0,.08);
  z-index: 1100;
  display: flex;
  flex-direction: column;
}
.drawer-body { overflow: auto; flex: 1; }
</style>
