<script setup>

import { provide, readonly } from "vue";
import { AuthProvider, NotificationProvider } from "./symbols/symbols.js";
import Navbar from "./components/Navbar/MainNavbar.vue";
import AlertNotification from "./components/AlertNotification/AlertNotification.vue";
import useAuth from "./composition/useAuth.js";
import useNotification from "./composition/useNotification.js";

const { user } = useAuth();

provide(AuthProvider, {
  user,
});

const { status, setStatus, close } = useNotification();

provide(NotificationProvider, {
  status: readonly(status),
  setStatus,
  close,
});
</script>

<template>
  <v-app> 
    <Navbar />
    <v-main class="flex-grow-1 bg-secondary">
      <div>
        <AlertNotification
          v-if="status.text !== ''"
          :type="status.type"
          closable
          @close="close"
        >
          {{ status.text }}
        </AlertNotification>
        <router-view v-slot="{ Component }">
          <v-slide-x-transition mode="out-in">
            <component :is="Component" />
          </v-slide-x-transition>
        </router-view>
      </div>
    </v-main>


    <v-footer class="footer bg-brown" style="max-height: 100px;">
      <p class="mb-0">The Board Game Library &copy; 2025</p>
    </v-footer>
  </v-app>
</template>

