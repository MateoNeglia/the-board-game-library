<script setup>
import { ref, watch } from "vue";
import useSupportChat from "../composition/useSupportChat.js";
import ChatMessage from "../components/ChatMessage/ChatMessage.vue";
import ActionButton from "../components/ActionButton/ActionButton.vue";

const messagesContainer = ref(null);
const { messages, newMessage, loading, user, handleSendMessage } = useSupportChat({ autoCreateForUser: true });

function scrollToBottom() {
  setTimeout(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
    }
  }, 100);
}

watch(() => messages.value, () => { if (messages.value.length > 0) scrollToBottom(); }, { deep: true });
</script>

<template>
  <div class="chat-container">
    <h1 class="mb-4">Soporte</h1>

    <div v-if="!user || !user.id" class="alert alert-warning">
      Debes iniciar sesión para chatear con soporte.
    </div>

    <div class="chat-messages" ref="messagesContainer">
      <div v-if="messages.length === 0" class="text-center p-4 text-muted">
        No hay mensajes aún. ¡Escribe tu consulta!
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
          placeholder="Escribe tu mensaje..."
          :disabled="!user || loading"
        />
        <ActionButton
          text="Enviar"
          color="primary"
          variant="vuetify"
          :full-width="false"
          :loading="loading"
          :disabled="!user || !newMessage.trim()"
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

.chat-input { padding: 10px 0; }
</style>