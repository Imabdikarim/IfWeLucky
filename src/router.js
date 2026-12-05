import { createRouter, createWebHistory } from "vue-router";
import Home from "./views/Home.vue";
import Book from "./views/Book.vue";
import MyBooking from "./views/MyBooking.vue";
import AdminBooking from "./views/AdminBooking.vue";
import MenuView from "./views/MenuView.vue";

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: Home },
    {
      path: "/book",
      name: "book",
      component: Book,
      meta: { title: "Reserve a table" },
    },
    {
      path: "/my-booking",
      name: "my-booking",
      component: MyBooking,
      meta: { title: "Find my booking" },
    },
    {
      path: "/admin-booking",
      name: "admin",
      component: AdminBooking,
      meta: { title: "Staff bookings", admin: true },
    },
    { path: "/menu", name: "menu", component: MenuView },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
  scrollBehavior: () => ({ top: 0, behavior: "smooth" }),
});
