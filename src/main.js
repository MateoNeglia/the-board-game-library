import "bootstrap/dist/css/bootstrap.min.css";
import "./css/global.css";
import "./styles/theme.css";
import "./services/firebase.js";
import "./services/firestore.js";
import { CldImage, CldTransformation } from "@cloudinary/vue";
import { cld } from "./plugins/cloudinary";
import { createPinia } from "pinia";
import { createApp } from "vue";
import App from "./App.vue";


import { createVuetify } from "vuetify";
import "vuetify/styles";

import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

import router from "./router/router.js";

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: "custom",
    themes: {
      custom: {
        dark: false,
        colors: {
          primary: "#606c38", 
          secondary: "#fefae0",
          accent: "#dda15e", 
          navy: "#283618", 
          mustard: "#bc6c25", 
          warmgray: "#8C8C8C", 
          brown: "#4B3832", 
          info: "#283618",
          warning: "#FFC107",
          error: "#F44336",
          success: "#4CAF50",
        },
      },
    },
  },
});

const app = createApp(App);
const pinia = createPinia();
app.component("CldImage", CldImage);
app.component("CldTransformation", CldTransformation);
app.config.globalProperties.$cloudinary = cld;
app.use(pinia);
app.use(vuetify);
app.use(router);
app.mount("#app");
