import { createRouter, createWebHistory } from "vue-router";
import { subscribeToAuthChanges } from "../services/auth.js";
import Home from "../pages/Home.vue";
import MyProfile from "../pages/MyProfile.vue";
import Login from "../pages/auth/Login.vue";
import Register from "../pages/auth/Register.vue";
import GameList from "@/pages/GameList.vue";
import GameDetails from "@/pages/GameDetails.vue";
import PricingList from "@/pages/PricingList.vue";
import Checkout from "@/pages/Checkout.vue";
import CheckoutSuccess from "@/pages/CheckoutSuccess.vue";
import CheckoutError from "@/pages/CheckoutError.vue";
import SobreNosotros from "@/pages/SobreNosotros.vue";
import PublicChat from "@/pages/PublicChat.vue";
import SupportChat from "../pages/SupportChat.vue";
import AdminSupportChat from "../pages/panel/AdminSupportChat.vue";
import AdminSupportInbox from "../pages/panel/AdminSupportInbox.vue";
import AdminPanel from "../pages/panel/AdminPanel.vue";
import GameControlPanel from "../pages/panel/GameControlPanel.vue";
import AdminPricingPanel from "../pages/panel/AdminPricingPanel.vue";
import CartPage from "../pages/CartPage.vue";

const routes = [
  {
    path: "/",
    component: Home,
    meta: { title: "Inicio" },
  },
  {
    path: "/iniciar-sesion",
    component: Login,
    meta: { title: "Iniciar Sesión" },
  },
  {
    path: "/registro",
    component: Register,
    meta: { title: "Registro" },
  },
  {
    path: "/perfil",
    component: MyProfile,
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: "/catalogo",
    component: GameList,
    meta: { title: "Catalogo" },
  },
  {
    path: "/game/:id",
    component: GameDetails,
    meta: { title: "Juego" },
  },
  {
    path: "/pricing",
    component: PricingList,
    meta: { title: "Nuestros Planes" },
  },
  {
    path: "/checkout/:id",
    component: Checkout,
    meta: { title: "Checkout", requiresAuth: true },
  },
  {
    path: "/checkout/success",
    component: CheckoutSuccess,
    meta: { title: "Pago Exitoso", requiresAuth: true },
  },
  {
    path: "/checkout/error",
    component: CheckoutError,
    meta: { title: "Pago Fallido", requiresAuth: true },
  },
  {
    path: "/sobre-nosotros",
    component: SobreNosotros,
    meta: { title: "Sobre Nosotros" },
  },
  {
    path: "/chat",
    component: PublicChat,
    meta: { 
      title: "Chat Público",
      requiresAuth: true 
    },
  },
  {
    path: "/support",
    component: SupportChat,
    meta: {
      title: "Soporte",
      requiresAuth: true,
    },
  },
  {
    path: "/admin",
    component: AdminPanel,
    meta: {
      title: "Administración",
      requiresAuth: true,
      requiresAdmin: true,
    },
  },
  {
    path: "/admin/game-control",
    component: GameControlPanel,
    meta: {
      title: "Control de Juegos",
      requiresAuth: true,
      requiresAdmin: true,
    },
  },
  {
    path: "/admin/pricing",
    component: AdminPricingPanel,
    meta: {
      title: "Administración de Suscripciones",
      requiresAuth: true,
      requiresAdmin: true,
    },
  },
  {
    path: "/admin/support",
    component: AdminSupportInbox,
    meta: {
      title: "Mensajes de Soporte",
      requiresAuth: true,
      requiresAdmin: true,
    },
  },
  {
    path: "/admin/support/:threadId",
    component: AdminSupportChat,
    meta: {
      title: "Soporte (Admin)",
      requiresAuth: true,
      requiresAdmin: true,
    },
  },
  {
    path: "/cart",
    component: CartPage,
    meta: {
      title: "Carrito",
      requiresAuth: true,
    },
  },

];


const router = createRouter({
  routes,
  history: createWebHistory(),
});


let userData;

subscribeToAuthChanges((newUser) => (userData = newUser));

router.beforeEach((to) => {

  if (to.meta.requiresAuth && userData.id === null) {
    return {
      path: "/iniciar-sesion",
    };
  } else if (to.meta.requiresAdmin && !userData.isAdmin) {
    return {
      path: "/",
    };
  } else if ((to.path === "/iniciar-sesion" || to.path === "/registro") && userData.id !== null) {
    
    return {
      path: "/",
    };
  }
});

router.afterEach((to) => {
  document.title = to.meta.title || "The Board Game Library";
});

export default router;
