<script setup>
import { inject, ref, computed, reactive } from "vue";
import { useRouter } from "vue-router";
import {
  AUTH_ERROR_MESSAGES,
  login,
  loginWithGoogle,
} from "../../services/auth.js";
import { NotificationProvider } from "../../symbols/symbols.js";
import ActionButton from "../../components/ActionButton/ActionButton.vue";
import {
  loginRules,
  authValidationMessages,
} from "../../validations/authValidations.js";
import { useVuelidate } from "@vuelidate/core";
import FormError from "../../components/FormError/FormError.vue";

const router = useRouter();
const { status, setStatus } = inject(NotificationProvider);

const form = reactive({
  email: "",
  password: ""
});

const rules = computed(() => loginRules(form));
const v$ = useVuelidate(rules, form);


const isSubmitting = ref(false);

async function handleSubmit() {
  const valid = await v$.value.$validate();
  if (!valid) {
    setStatus({ type: "danger", text: "Revisa los campos del formulario." });
    return;
  }

  if (isSubmitting.value) return;
  isSubmitting.value = true;

  try {
    await login({ email: form.email, password: form.password });
    setStatus({ type: "success", text: "Sesión iniciada correctamente." });
    router.push("/");
  } catch (err) {
    setStatus({
      type: "danger",
      text: AUTH_ERROR_MESSAGES[err.code] || err.message || "Login fallido",
    });
  } finally {
    isSubmitting.value = false;
  }
}

async function handleGoogleLogin() {
  if (isSubmitting.value) return;

  isSubmitting.value = true;
  try {
    await loginWithGoogle();
    setStatus({ type: "success", text: "Sesión iniciada con Google." });
    router.push("/");
  } catch (err) {
    setStatus({
      type: "danger",
      text: err.message || "Login con Google fallido",
    });
  } finally {
    isSubmitting.value = false;
  }
}

function goRegister() {
  router.push("/registro");
}
</script>


<template>
  <section class="login-page d-flex flex-column min-vh-100">
        <!-- Form section -->
    <div class="form-section flex-grow-1 d-flex justify-content-center align-items-center p-4">
      <div class="form-container bg-white p-4 rounded shadow" style="max-width: 420px; width: 100%;">
        <h2 class="text-center mb-3">Ingresar</h2>

        <form @submit.prevent="handleSubmit">
          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input
                id="email"
                v-model="form.email"
                type="email"
                class="form-control"
                :disabled="isSubmitting"
                @input="v$.email.$touch()"
              />
              <FormError
                  :errors="v$.email.$errors.map(e => authValidationMessages[e.$validator])"
                />

          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              class="form-control"
              :disabled="isSubmitting"
              @input="v$.password.$touch()"
            />
            <FormError
              :errors="v$.password.$errors.map(e => authValidationMessages[e.$validator])"
            />
          </div>
          <ActionButton
            text="Ingresar"
            type="submit"
            variant="vuetify"
            color="primary"
            :loading="isSubmitting"
            :disabled="isSubmitting"
          />
        </form>

        <!-- Google login -->
        <div class="google-login-wrapper mt-3">
          <ActionButton
            text="Ingresar con Google"
            color="primary"
            variant="vuetify"
            :loading="isSubmitting"
            :disabled="isSubmitting"
            @click="handleGoogleLogin"
          />
        </div>
        
        <div class="d-flex flex-column mt-3">
          <a href="#" class="btn btn-link text-decoration-none text-primary" @click="goRegister">
            Aún no tengo una cuenta
          </a>        
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.navbar {
  background-color: var(--color-primary);
}
.logo {
  color: #fff;
  font-size: 1.25rem;
}
.form-container h2 {
  color: var(--color-primary-navy);
}
.google-login-wrapper :deep(button) {
  width: 100%;
}
</style>


