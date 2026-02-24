import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import ShowDetailPage from "../pages/ShowDetailPage.vue";

const routes = [
  { path: "/", component: HomePage },
  { path: "/show/:id", component: ShowDetailPage },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
