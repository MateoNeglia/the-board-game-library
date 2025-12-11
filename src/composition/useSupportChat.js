import { ref, onMounted, onUnmounted } from "vue";
import useAuth from "./useAuth";
import {
  getOrCreateThreadForUser,
  subscribeToThreadMessages,
  sendThreadMessage,
} from "../services/support-chat.js";

export default function useSupportChat({ threadId = null, autoCreateForUser = false } = {}) {
  const { user } = useAuth();
  const messages = ref([]);
  const newMessage = ref("");
  const loading = ref(false);
  const currentThreadId = ref(threadId);
  let unsubscribe = null;

  async function ensureThread() {
    if (!currentThreadId.value && autoCreateForUser && user.value?.id) {
      const thread = await getOrCreateThreadForUser(user.value.id, user.value.displayName || user.value.email || "Usuario");
      currentThreadId.value = thread.id;
    }
  }

  onMounted(async () => {
    await ensureThread();
    if (!currentThreadId.value) return;
    unsubscribe = subscribeToThreadMessages(currentThreadId.value, (list) => {
      messages.value = list;
    });
  });

  onUnmounted(() => {
    if (unsubscribe) unsubscribe();
  });

  async function handleSendMessage() {
    if (!newMessage.value.trim() || loading.value || !user.value?.id || !currentThreadId.value) return;
    loading.value = true;
    try {
      await sendThreadMessage(currentThreadId.value, {
        senderId: user.value.id,
        senderName: user.value.displayName || user.value.email || "Usuario",
        text: newMessage.value.trim(),
      });
      newMessage.value = "";
    } catch (err) {
      console.error("[useSupportChat] Error al enviar mensaje:", err);
    } finally {
      loading.value = false;
    }
  }

  return {
    messages,
    newMessage,
    loading,
    user,
    currentThreadId,
    handleSendMessage,
  };
}