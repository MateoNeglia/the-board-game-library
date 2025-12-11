<script setup>
import { reactive, watch, ref } from "vue";
import { useVuelidate } from "@vuelidate/core";
import { required, minLength, maxLength, email as emailRule, helpers } from "@vuelidate/validators";
import BaseModal from "./BaseModal.vue";
import ImageUploader from "../ImageUploader/ImageUploader.vue";
import FormError from "../FormError/FormError.vue";


import { checkEmailExists } from "@/services/user-profiles"; 

const props = defineProps({
  modelValue: Boolean,
  loading: Boolean,
  form: { type: Object, required: true }
});

const emit = defineEmits(["update:modelValue", "submit"]);


const localForm = reactive({ ...props.form });


const file = ref(null);


watch(
  () => props.form,
  newVal => Object.assign(localForm, newVal),
  { deep: true }
);



const twoLetters = helpers.withMessage(
  "El nombre de usuario debe contener al menos dos letras.",
  value => /.*[A-Za-z].*[A-Za-z].*/.test(value)
);

const uniqueEmail = helpers.withAsync(async value => {
  if (!value) return true;
  const exists = await checkEmailExists(value);
  return !exists;
});


const fileSizeUnder2mb = helpers.withMessage(
  "La imagen debe ser menor a 2 MB.",
  value => {
    if (!value) return true;
    return value.size < 2 * 1024 * 1024;
  }
);

const isImage = helpers.withMessage(
  "El archivo debe ser una imagen.",
  value => {
    if (!value) return true;
    return value.type.startsWith("image/");
  }
);

const rules = {
  username: {    
    minLength: minLength(3),
    maxLength: maxLength(15),
    twoLetters
  },
  email: {
    required,
    email: emailRule,
    uniqueEmail: helpers.withMessage("El correo electrónico ya está en uso.", uniqueEmail)
  },
  password: { required },
  passwordConfirm: { required },
  role: { required },
  photoURL: { fileSizeUnder2mb, isImage }
};

const v$ = useVuelidate(rules, localForm);


async function submit() {
  await v$.value.$validate();

  if (v$.value.$invalid) return;

  if (localForm.password !== localForm.passwordConfirm) {
    alert("Las contraseñas no coinciden.");
    return;
  }

  emit("submit", { ...localForm }, localForm.photoURL);
}

function close() {
  if (!props.loading) emit("update:modelValue", false);
}
</script>

<template>
  <BaseModal
    :modelValue="modelValue"
    title="Crear Nuevo Usuario"
    :loading="loading"
    @update:modelValue="$emit('update:modelValue', $event)"
    @confirm="submit"
  >

    <div class="mb-3">
      <label class="form-label">Username</label>
      <input v-model="localForm.username" class="form-control" />
      <FormError :errors="v$.username.$errors.map(e => e.$message)" />
    </div>

    <div class="mb-3">
      <label class="form-label">Email</label>
      <input v-model="localForm.email" type="email" class="form-control" />
      <FormError :errors="v$.email.$errors.map(e => e.$message)" />
    </div>

    <div class="mb-3">
      <label class="form-label">Password</label>
      <input v-model="localForm.password" type="password" class="form-control" />
      <FormError :errors="v$.password.$errors.map(e => e.$message)" />
    </div>

    <div class="mb-3">
      <label class="form-label">Confirm Password</label>
      <input v-model="localForm.passwordConfirm" type="password" class="form-control" />
      <FormError :errors="v$.passwordConfirm.$errors.map(e => e.$message)" />
    </div>

    <div class="mb-3">
      <label class="form-label">Role</label>
      <select v-model="localForm.role" class="form-select">
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <FormError :errors="v$.role.$errors.map(e => e.$message)" />
    </div>
    
    <div class="mb-3">
      <label class="form-label">Avatar</label>
      <ImageUploader v-model="localForm.photoURL" />
      <FormError :errors="v$.photoURL.$errors.map(e => e.$message)" />
    </div>
  </BaseModal>
</template>
