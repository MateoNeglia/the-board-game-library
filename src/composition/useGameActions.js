import { computed, inject } from "vue";
import { useRouter } from "vue-router";
import useAuth from "@/composition/useAuth";
import { useCartStore } from "@/stores/cartStore";
import { NotificationProvider } from "@/symbols/symbols.js";

export function useGameActions() {
  const router = useRouter();
  const { user } = useAuth();
  const cart = useCartStore();
  const { setStatus } = inject(NotificationProvider);


  const hasSubscription = computed(() => !!user.value?.subscriptionId);
  const isLogged = computed(() => !!user.value.id);

  function guardRentAction() {
    if (!isLogged.value) return "/iniciar-sesion";
    if (!hasSubscription.value) return "/pricing";
    return null;
  }


  function addToCart(game) {
    const redirect = guardRentAction();
    if (redirect) return router.push(redirect);

    cart.addToCart(game, {});
    setStatus({
      type: "success",
      text: "Juego agregado al carrito.",
    });
  }


  function rentNow(game) {
    const redirect = guardRentAction();
    if (redirect) return router.push(redirect);

    cart.addToCart(game, {});
    router.push("/cart");
  }

  return {
    addToCart,
    rentNow,
  };
}
