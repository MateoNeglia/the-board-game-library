<script setup>
import { ref, computed, watch } from "vue";
import { useRoute } from "vue-router";
import useSupportChat from "../../composition/useSupportChat.js";
import ChatMessage from "../../components/ChatMessage/ChatMessage.vue";
import ActionButton from "../../components/ActionButton/ActionButton.vue";

const route = useRoute();
const threadId = route.params.threadId;

const messagesContainer = ref(null);

const { messages, newMessage, loading, user, handleSendMessage } = useSupportChat({ threadId });

function scrollToBottom() {
  setTimeout(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
    }
  }, 50);
}

watch(
  () => messages.value,
  () => { if (messages.value.length) scrollToBottom(); },
  { deep: true }
);

const chattingWith = computed(() => {
  if (!user.value) return "Cargando usuario...";
  const name = user.value.name || null;
  const email = user.value.email || null;
  if (name && email) return `${name} (${email})`;
  return name || email || "Usuario desconocido";
});
</script>

<template>
  <div class="chat-container">

    <h4 class="mb-3">
      Soporte con: <span class="text-primary">{{ chattingWith }}</span>
    </h4>

    <ActionButton
      text="Volver a Inbox"
      color="primary"
      variant="vuetify"
      :full-width="false"
      @click="$router.push('/admin/support')"
    />
    
    <div class="chat-messages" ref="messagesContainer">
      <div v-if="messages.length === 0" class="text-center p-4 text-muted">
        No hay mensajes aún.
      </div>

      <ChatMessage
        v-for="message in messages"
        :key="message.id"
        :message="message"
        :is-current-user="user && message.userId === user.id"
      />
    </div>
    
    <div class="chat-input">
      <form @submit.prevent="handleSendMessage" class="d-flex">
        <input
          v-model="newMessage"
          type="text"
          class="form-control me-2"
          placeholder="Responder..."
          :disabled="loading"
        />
        <ActionButton
          text="Enviar"
          color="primary"
          variant="vuetify"
          :full-width="false"
          :loading="loading"
          :disabled="!newMessage.trim()"
        />
      </form>
    </div>

  </div>
</template>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 150px);
  max-width: 800px;
  margin: 0 auto;
}
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
}
.chat-input {
  padding: 10px 0;
}
</style>
