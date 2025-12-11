import { ref } from "vue";

export default function useNotification() {
  const status = ref({
    type: "info",
    text: "",
  });
  let dismissTimer = null;

  function setStatus({ text, type = "info" }, { duration = 4000 } = {}) {
    status.value = {
      text,
      type,
    };
    // Auto-dismiss after duration
    if (dismissTimer) {
      clearTimeout(dismissTimer);
      dismissTimer = null;
    }
    if (text && duration > 0) {
      dismissTimer = setTimeout(() => {
        status.value.text = "";
        dismissTimer = null;
      }, duration);
    }
  }

  function close() {
    status.value.text = "";
    if (dismissTimer) {
      clearTimeout(dismissTimer);
      dismissTimer = null;
    }
  }

  return {
    status,
    setStatus,
    close,
  };
}
