<script setup>
import { reactive, watch, ref, computed } from "vue";
import BaseModal from "./BaseModal.vue";
import ImageUploader from "../ImageUploader/ImageUploader.vue";
//validacion
import { useVuelidate } from "@vuelidate/core";
import FormError from "../FormError/FormError.vue";
import { required, minLength, maxLength, email as emailRule, helpers } from "@vuelidate/validators";
import { editUserValidations } from "../../validations/userValidations.js";

const props = defineProps({
  modelValue: Boolean,
  loading: Boolean,
  user: Object
});

const emits = defineEmits(["update:modelValue", "submit"]);


const localForm = reactive({
  username: "",
  email: "",  
  role: "user"
});

const newAvatar = ref(null);


const currentAvatar = ref(null);


watch(
  () => props.modelValue,
  (open) => {
    if (open && props.user) {
      Object.assign(localForm, {
        username: props.user.displayName || "",
        email: props.user.email || "",
        role: props.user.role || "user",
      });
      
      currentAvatar.value = props.user.photoURL || null;

      newAvatar.value = null;
    }
  },
  { immediate: true }
);

const v$ = useVuelidate(editUserValidations, localForm);

async function submit() {
  await v$.value.$validate();
  if (!v$.value.$error) {
    emits(
      "submit",
      { ...localForm },     
      newAvatar.value       
    );
  }
}
</script>

<template>
  <BaseModal
    :modelValue="modelValue"
    title="Edit User"
    :loading="loading"
    @update:modelValue="$emit('update:modelValue', $event)"
    @confirm="submit"
  >
    
    <div class="mb-3">
      <label class="form-label">Username</label>
      <input v-model="localForm.username" class="form-control" required />
      <FormError :errors="v$.username.$errors.map(e => e.$message)" />
    </div>

    
    <div class="mb-3">
      <label class="form-label">Email</label>
      <input v-model="localForm.email" type="email" class="form-control" required />
      <FormError :errors="v$.email?.$errors.map(e => e.$message)" />
    </div>

    
    <div class="mb-3">
      <label class="form-label">Role</label>
      <select v-model="localForm.role" class="form-select">
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <FormError :errors="v$.role?.$errors.map(e => e.$message)" />
    </div>

    
    <div v-if="currentAvatar" class="text-center mb-3">
      <label class="form-label">Current Avatar:</label>
      <img
        :src="currentAvatar"
        class="rounded"
        width="96"
      />
    </div>

    
    <div class="mb-3">
      <label class="form-label">New Avatar</label>
      <ImageUploader v-model="newAvatar" />
      <FormError :errors="v$.newAvatar?.$errors.map(e => e.$message)" />
    </div>
  </BaseModal>
</template>
