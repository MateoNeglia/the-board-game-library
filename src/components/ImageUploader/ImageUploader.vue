<script setup>
import { ref, watch } from "vue";
import { BIconCloudUpload } from "bootstrap-icons-vue";

const props = defineProps({
  modelValue: File || null,
  initialImage: String 
});


const emits = defineEmits(["update:modelValue"]);

const fileInput = ref(null);
const dragging = ref(false);
const imageUrl = ref(null);

watch(
  () => props.modelValue,
  (file) => {
    if (file) {
      imageUrl.value = URL.createObjectURL(file);
    } else {
      imageUrl.value = props.initialImage || null;
    }
  },
  { immediate: true }
);


const triggerUpload = () => fileInput.value?.click();

const setFile = (file) => {
  emits("update:modelValue", file);
  imageUrl.value = file ? URL.createObjectURL(file) : null;
};

const handleFileChange = (event) => {
  
  const file = event.target.files[0];
  if (file) setFile(file);
};

const handleDrop = (event) => {
  event.preventDefault();
  dragging.value = false;

  const file = event.dataTransfer.files[0];
  if (file) setFile(file);
};

const handleDragOver = (event) => {
  event.preventDefault();
  dragging.value = true;
};
const handleDragLeave = () => (dragging.value = false);
</script>

<template>
  <v-card
    class="pa-6 d-flex flex-column align-center justify-center text-center"
    :elevation="dragging ? 8 : 2"
    :color="dragging ? 'blue-grey-lighten-4' : 'white'"
    rounded="lg"
    @click="triggerUpload"
    @drop="handleDrop"
    @dragover="handleDragOver"
    @dragleave="handleDragLeave"
    style="cursor:pointer"
  >
    <input
      ref="fileInput"
      type="file"
      class="d-none"
      accept="image/*"
      @change="handleFileChange"
    />

    <div v-if="imageUrl">
      <v-avatar size="160" rounded="lg">
        <img :src="imageUrl" alt="preview" width="160"  />
      </v-avatar>
    </div>

    <div v-else>
      <BIconCloudUpload width="50" height="50" class="mb-3" style="color:#555;" />
      <div class="text-h6">Arrastra tu imagen</div>
      <div class="text-body-2 mt-1">o haz clic para subir</div>
    </div>
  </v-card>
</template>
