import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import { createRental } from '@/services/rentalsService.js';

const STORAGE_KEY = 'tbgl_cart_v1';

export const useCartStore = defineStore('cart', () => {
  const router = useRouter();


  const items = ref(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
  const isProcessing = ref(false);

  watch(items, (v) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
  }, { deep: true });

  const count = computed(() => items.value.length);
  const subtotal = computed(() =>
    items.value.reduce((s, it) => s + (it.pricePerDay || 0) * (it.days || 1), 0)
  );

  function findIndex(gameId) {
    return items.value.findIndex(i => i.game.id === gameId);
  }

  function addToCart(game, opts = {}) {

    const idx = findIndex(game.id);
    if (idx !== -1) return false;
    const pricePerDay = opts.pricePerDay ?? (game.pricePerDay ?? 100); 
    items.value.push({
      game,
      days: opts.days ?? 1,
      pricePerDay
    });
    return true;
  }

  function removeFromCart(gameId) {
    const idx = findIndex(gameId);
    if (idx !== -1) items.value.splice(idx, 1);
  }

  function updateDays(gameId, days) {
    const idx = findIndex(gameId);
    if (idx !== -1) items.value[idx].days = Math.max(1, Math.floor(days));
  }

  function clearCart() {
    items.value = [];
  }

  async function checkout(user) {
    if (!user || !user.id) throw new Error('User not authenticated');
    if (items.value.length === 0) throw new Error('Cart vacío');

    isProcessing.value = true;
    try {
      const rentalPayload = {
        userId: user.id,
        items: items.value.map(i => ({
          gameId: i.game.id,
          name: i.game.name,
          cover: i.game.cover || '',
          days: i.days,
          pricePerDay: i.pricePerDay,
          subtotal: (i.pricePerDay || 0) * (i.days || 1),
        })),
        total: subtotal.value,
        status: 'pending', 
        createdAt: new Date().toISOString(),
      };

      const created = await createRental(rentalPayload);

      
      clearCart();
      
      return created;
    } finally {
      isProcessing.value = false;
    }
  }

  return {
    items, count, subtotal, isProcessing,
    addToCart, removeFromCart, updateDays, clearCart, checkout
  };
});
