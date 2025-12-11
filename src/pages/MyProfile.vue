<script setup>
import { ref, reactive, onMounted, inject, computed } from "vue";
import { Timestamp } from "firebase/firestore";
import { useRouter } from "vue-router";
import { logout } from "../services/auth.js";
import { updateUserProfile  } from "../services/user-profiles.js";
import { NotificationProvider } from "../symbols/symbols.js";
import useAuth from "../composition/useAuth.js";
import useNotification from "../composition/useNotification.js";
import UserProfileDetails from "../components/UserProfileDetails/UserProfileDetails.vue";
import ActionButton from "../components/ActionButton/ActionButton.vue";


import ImageUploader from "../components/ImageUploader/ImageUploader.vue";
import { extensionFromMIME } from '../helpers/strings.js';
import { uploadFile } from '../services/storage.js';


import { profileEditValidations } from "../validations/userValidations.js";
import useVuelidate from "@vuelidate/core";
import FormError from "../components/FormError/FormError.vue";


import {
  BIconGear,
  BIconPencilSquare,
  BIconSpeedometer2,
  BIconBoxArrowRight,
} from "bootstrap-icons-vue";

const router = useRouter();
const { user } = useAuth();
const { status, close } = useNotification();
const { setStatus } = inject(NotificationProvider);

const loadingProfile = ref(true);

onMounted(async () => {  
  loadingProfile.value = false;  
  
  localForm.username = user.value?.displayName ?? "";  
  localForm.photoURL = null;
});


const localForm = reactive({
  username: "",
  photoURL: null,       
});


const v$ = useVuelidate(profileEditValidations, localForm);

const editDialog = ref(false);
const updating = ref(false);

async function handleUnifiedUpdate() {  
  const isValid = await v$.value.$validate();
  
  if (!isValid) {
    setStatus({
      type: "danger",
      text: "Por favor corrige los errores del formulario.",
    });
    return;
  }

  try {
    updating.value = true;

    let photoURL;
    if (localForm.photoURL) {
      
      const ext = extensionFromMIME(localForm.photoURL.type) || "jpg";
      
      const path = `images/profiles/${Date.now()}.${ext}`;
      
      photoURL = await uploadFile(path, localForm.photoURL);      
    }   

    await updateUserProfile(user.value.id,{
      displayName: localForm.username,
      photoURL: photoURL
    });    

    setStatus({
      type: "success",
      text: "Perfil actualizado correctamente.",
    });

    editDialog.value = false;


  } catch (err) {
    setStatus({
      type: "danger",
      text: err.message || "Error al actualizar el perfil.",
    });
  } finally {
    updating.value = false;
  }
}

async function handleLogout() {
  try {
    await logout();

    setStatus({
      type: "success",
      text: "Sesión cerrada correctamente.",
    });

    router.push("/iniciar-sesion");
  } catch (err) {
    setStatus({
      type: "danger",
      text: err.message || "Error al cerrar sesión.",
    });
  }
}

const formattedSubscriptionDate = computed(() => {
  if (!user.value?.subscriptionSince) return null;

  const ts = user.value.subscriptionSince;
  const date = ts instanceof Timestamp ? ts.toDate() : new Date(ts);

  return date.toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
});
</script>

<template>
  <div class="container py-6">    

    <template v-if="loadingProfile">
      <v-card class="pa-4 mb-4">
        <v-skeleton-loader type="avatar, text, text, button"></v-skeleton-loader>
      </v-card>
    </template>

    <template v-else >
      <v-row class="align-center justify-space-between mb-4">
        <UserProfileDetails :user="user" />

      <v-menu offset-y>
        <template #activator="{ props }">
          <v-btn icon variant="text" v-bind="props">
            <BIconGear class="fs-3" />
          </v-btn>
        </template>

        <v-list density="compact">
          <v-list-item @click="editDialog = true">
            <BIconPencilSquare class="me-2" />
            Editar perfil
          </v-list-item>

          <v-list-item
            v-if="user && user.isAdmin"
            @click="$router.push('/admin')"
          >
            <BIconSpeedometer2 class="me-2" />
            Panel de administración
          </v-list-item>

          <v-divider />

          <v-list-item class="text-danger" @click="handleLogout">
            <BIconBoxArrowRight class="me-2" />
            Cerrar sesión
          </v-list-item>
        </v-list>
      </v-menu>
      </v-row>
      
    </template>

    <v-card
      v-if="user.subscriptionId"
      class="mt-5 pa-4"
      elevation="2"
      rounded="lg"
    >
      <h3 class="text-h6 mb-2">Mi Suscripción</h3>
      <p class="mb-1"><strong>Plan:</strong></p>
        <v-chip                  
          color="primary"
          text-color="white"
          label
          size="small"
          class="mb-3"
        >
          {{ user.subscriptionTitle }}
        </v-chip>
        
        
      <p class="mb-1">
        <strong>Periodo:</strong> {{ user.subscriptionTitle }}
      </p>
      <p v-if="formattedSubscriptionDate">
        <strong>Renovación:</strong> {{ formattedSubscriptionDate }}
      </p>
    </v-card>
    <div v-else>
      <p>
        No tienes una suscripción activa. 
      </p>
    </div>
  

    <v-dialog v-model="editDialog" max-width="520px">
      <v-card>
        <v-card-title class="text-h6">Editar Perfil</v-card-title>

        <v-card-text>
          <div class="mb-4">
            <label class="form-label fw-semibold">Nombre de usuario</label>
            <input 
              v-model="localForm.username" 
              type="text"
              class="form-control"
            />

            <FormError 
              :errors="v$.username.$errors.map(e => e.$message)" 
            />
          </div>

          <div class="mb-4">
            <label class="form-label fw-semibold">Avatar</label>

            <ImageUploader
              v-model="localForm.photoURL"
              :image-url="user?.photoURL"
            />

            
          </div>
        </v-card-text>

        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="editDialog = false">Cancelar</v-btn>

          <ActionButton
            text="Guardar cambios"
            color="primary"
            variant="vuetify"
            :full-width="false"
            :loading="updating"
            @click="handleUnifiedUpdate"
          />
        </v-card-actions>
      </v-card>
    </v-dialog>

  </div>
</template>
