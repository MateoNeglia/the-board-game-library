<script setup>
import { useRouter } from "vue-router";
import { computed, inject } from "vue";
import { AuthProvider, NotificationProvider } from "../../symbols/symbols.js";
import CartIcon from "../Cart/CartIcon.vue";

const router = useRouter();

// user
const auth = inject(AuthProvider);
const user = auth.user;

// notifications
const { setStatus } = inject(NotificationProvider);

const DEFAULT_AVATAR = (process.env.BASE_URL || "/") + "default-avatar.svg";

const avatarSrc = computed(() => {
  const src = user?.value.photoURL;  
  return src && String(src).trim() !== "" ? src : DEFAULT_AVATAR;
});

function onImgError(e) {
  e.target.src = DEFAULT_AVATAR;
  e.target.onerror = null;
}

</script>


<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-navbar">
    <div class="container">
      <a class="navbar-brand" href="/">
        <h1 class="navbar-brand-title" style="background-image: url('/tbgl-full.svg');">The Board Game Library</h1>
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbar"
        aria-controls="navbar"
        aria-expanded="false"
        aria-label="Abrir/cerrar menú de navegación"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div id="navbar" class="collapse navbar-collapse">
        <div class="d-flex justify-content-between align-items-center w-100">
          <ul class="navbar-nav">
            <li class="nav-item">
              <router-link class="nav-link" to="/">Home</router-link>              
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/pricing">Rentar</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/catalogo"
                >Catálogo</router-link
              >
            </li>
            <li v-if="user.id !== null" class="nav-item">
              <router-link class="nav-link" to="/chat">Chat Público</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/sobre-nosotros">Sobre Nosotros</router-link>
            </li>            
          </ul>

          <div class="d-flex justify-content-between align-items-center">
            <template v-if="user.id !== null">
              <router-link to="/perfil" class="d-flex align-items-center text-decoration-none">
                <div class="navbar-avatar">
                  <img :src="avatarSrc" alt="avatar" width="40" height="40" @error="onImgError" />
                </div>
                <div class="navbar-text">{{ user.displayName || user.email }}</div>
              </router-link>
              <CartIcon />
            </template>
            <template v-else>
                            <ul class="navbar-nav">
              <template v-if="user.id === null">
                <li class="nav-item">
                  <router-link class="nav-link" to="/iniciar-sesion"
                    >Iniciar Sesión</router-link
                  >
                </li>
                <li class="nav-item">
                  <router-link class="nav-link" to="/registro"
                    >Crear Cuenta
                  </router-link>
                </li>
              </template>

            </ul>
            </template>


          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar-brand-title {
  font-size: 0;
  line-height: 0;
  margin: 0;
  display: block;
  width: 150px; 
  height: 50px; 
  background-repeat: no-repeat;
  background-position: left center;
  background-size: contain;
}
</style>
