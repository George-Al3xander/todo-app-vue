import { createApp } from "vue";

import { createPinia } from "pinia";

import { HomePage } from "@/pages/home";

const pinia = createPinia();
export const app = createApp(HomePage);

app.use(pinia);
