<script setup>
import { inject, ref, reactive, computed } from "vue";
import { useRouter } from "vue-router";
import { register, loginWithGoogle, AUTH_ERROR_MESSAGES } from "../../services/auth.js";
import { NotificationProvider } from "../../symbols/symbols.js";
import ActionButton from "../../components/ActionButton/ActionButton.vue";
import { registerRules, authValidationMessages } from "../../validations/authValidations.js";
import { useVuelidate } from "@vuelidate/core";
import FormError from "../../components/FormError/FormError.vue";

const router = useRouter();
const { status, setStatus } = inject(NotificationProvider);

const form = reactive({
  email: "",
  password: "",
  passwordConfirm: "",
});

const isSubmitting = ref(false);

const rules = computed(() => registerRules(form));
const v$ = useVuelidate(rules, form);

async function handleSubmit() {
  const valid = await v$.value.$validate();
  if (!valid) {
    setStatus({ type: "danger", text: "Revisa los campos del formulario." });
    return;
  }

  if (isSubmitting.value) return;
  isSubmitting.value = true;

  try {
    console.log("FORM BEFORE REGISTER:", { 
      email: form.email,
      password: form.password,
      passwordConfirm: form.passwordConfirm
    });

    await register({
      email: form.email,
      password: form.password,
    });

    setStatus({ type: "success", text: "Cuenta creada correctamente." });
    router.push("/");
  } catch (err) {
    setStatus({
      type: "danger",
      text: AUTH_ERROR_MESSAGES[err.code] || err.message || "Registro fallido",
    });
  } finally {
    isSubmitting.value = false;
  }
}

async function handleGoogleRegister() {
  if (isSubmitting.value) return;

  isSubmitting.value = true;
  try {
    await loginWithGoogle();
    setStatus({ type: "success", text: "Registro con Google correcto." });
    router.push("/");
  } catch (err) {
    setStatus({
      type: "danger",
      text: err.message || "Registro con Google fallido",
    });
  } finally {
    isSubmitting.value = false;
  }
}

function goLogin() {
  router.push("/iniciar-sesion");
}
</script>


<template>
  <section class="register-page d-flex flex-column min-vh-100">
    <div class="form-section flex-grow-1 d-flex justify-content-center align-items-center p-4">
      <div class="form-container bg-white p-4 rounded shadow" style="max-width: 420px; width: 100%;">
        <h2 class="text-center mb-3">Registrarse</h2>

        <form @submit.prevent="handleSubmit">

          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              class="form-control"
              :disabled="isSubmitting"
            
            />
            <FormError
              v-if="v$.email.$error"
              :errors="v$.email.$errors.map(e => authValidationMessages[e.$validator])"
            />
          </div>

          <div class="mb-3">
            <label for="password" class="form-label">Contraseña</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              class="form-control"
              :disabled="isSubmitting"
            
            />
            <FormError
              v-if="v$.password.$error"
              :errors="v$.password.$errors.map(e => authValidationMessages[e.$validator])"
            />
          </div>

          <div class="mb-3">
            <label for="passwordConfirm" class="form-label">Confirmar contraseña</label>
            <input
              id="passwordConfirm"
              v-model="form.passwordConfirm"
              type="password"
              class="form-control"
              :disabled="isSubmitting"
            
            />
            <FormError
              v-if="v$.passwordConfirm.$error"
              :errors="v$.passwordConfirm.$errors.map(e => authValidationMessages[e.$validator])"
            />
          </div>

          <ActionButton
            text="Crear cuenta"
            type="submit"
            variant="vuetify"
            color="primary"
            :loading="isSubmitting"
            :disabled="isSubmitting"
          />
        </form>

        <div class="google-login-wrapper mt-3">
          <ActionButton
            text="Registrarse con Google"
            color="primary"
            variant="vuetify"
            :loading="isSubmitting"
            :disabled="isSubmitting"
            @click="handleGoogleRegister"
          />
        </div>

        <div class="d-flex flex-column mt-3">
          <a href="#" class="btn btn-link text-decoration-none text-primary" @click.prevent="goLogin">
            Ya tengo una cuenta
          </a>
        </div>
      </div>
    </div>
  </section>
</template>


<style scoped>
.google-login-wrapper :deep(button) {
  width: 100%;
}
</style>
