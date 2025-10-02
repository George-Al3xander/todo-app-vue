import { createApp } from "vue";

import { createPinia } from "pinia";
import piniaPersist from "pinia-plugin-persistedstate";

import { HomePage } from "@/pages/home";

const pinia = createPinia();
pinia.use(piniaPersist);
export const app = createApp(HomePage);

app.use(pinia);
