<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import ActionButton from '../ActionButton/ActionButton.vue';

const router = useRouter();
const props = defineProps({
  user: {
    type: Object,
  },
});

const DEFAULT_AVATAR = (process.env.BASE_URL || '/') + 'default-avatar.svg';
const avatarSrc = computed(() => {  
  const src = props.user?.photoURL;
  return src && String(src).trim() !== '' ? src : DEFAULT_AVATAR;
});

function onImgError(e) {
  e.target.src = DEFAULT_AVATAR;
  e.target.onerror = null;
}

function handleChatSupport() {
  router.push("/support");
}

</script>

<template>
  <div class="d-flex align-items-center">
    <div class="image-container">
      <img
          :src="avatarSrc"
          :alt="`Foto de perfil de ${user.displayName || user.email}`"
          @error="onImgError"
          width="200"
          height="200"
        />

    </div>
    <div class="mb-3 flex-column align-items-center">      
      <h3>
        <template v-if="user.displayName">
          {{ user.displayName }}
        </template>
        <template v-else>
          <span class="fst-italic">No especificado</span>
        </template>
      </h3>
      <p>{{ user.email }}</p>
      <ActionButton
        text="Chatear con Soporte"
        color="primary"
        :full-width="false"
        variant="vuetify"
        :loading="updating"
        @click="handleChatSupport"
      />      
    </div>     
  </div>
</template>

<style>
.image-container {
  margin-right: 20px;
  border-radius: 50%;
  overflow: hidden;
}
@media (max-width: 768px) {
  .image-container {
    max-width: 100px;
    max-height: 100px; 
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
}

</style>
