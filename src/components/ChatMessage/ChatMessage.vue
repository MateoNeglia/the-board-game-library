<script setup>
defineProps({
  message: {
    type: Object,
    required: true
  },
  isCurrentUser: {
    type: Boolean,
    default: false
  }
});
</script>

<template>
  <div class="chat-message" :class="{ 'current-user': isCurrentUser }">
    <div class="message-container">
      <div class="message-header">
        <strong>{{ message.name }}</strong>
        <small v-if="message.created_at">
          {{ new Date(message.created_at.toDate()).toLocaleString() }}
        </small>
      </div>
      <div class="message-body">
        {{ message.text }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.chat-message {
  margin-bottom: 10px;
  display: flex;
}

.message-container {
  max-width: 70%;
  padding: 10px;
  border-radius: 10px;
  background-color: #f1f1f1;
}

.message-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
  font-size: 0.9em;
}

.message-body {
  word-break: break-word;
}

.current-user {
  justify-content: flex-end;
}

.current-user .message-container {
  background-color: #d1e7ff;
}
</style>