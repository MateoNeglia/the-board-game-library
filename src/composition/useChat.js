import { ref, onMounted, onUnmounted } from "vue";
import { sendMessage, getMessages } from "../services/chat";
import useAuth from "./useAuth";

export default function useChat() {
  const { user } = useAuth();
  const messages = ref([]);
  const newMessage = ref("");
  const loading = ref(false);
  let unsubscribe = null;

  onMounted(() => {
    // Suscribirse a los mensajes
    unsubscribe = getMessages((newMessages) => {
      messages.value = newMessages;
    });
  });

  onUnmounted(() => {
    // Cancelar la suscripción cuando el componente se desmonta
    if (unsubscribe) {
      unsubscribe();
    }
  });

  async function handleSendMessage() {
    if (!newMessage.value.trim() || !user.value || loading.value) return;
    
    loading.value = true;
    try {
      await sendMessage({
        name: user.value.displayName || "Usuario",
        text: newMessage.value.trim(),
        userId: user.value.id
      });
      newMessage.value = "";
    } catch (error) {
      console.error("Error al enviar mensaje:", error);
    } finally {
      loading.value = false;
    }
  }

  return {
    messages,
    newMessage,
    loading,
    user,
    handleSendMessage
  };
}