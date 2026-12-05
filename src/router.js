import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import Book from './views/Book.vue'
import MyBooking from './views/MyBooking.vue'
import AdminBooking from './views/AdminBooking.vue'

import DashboardLayout from './layouts/DashboardLayout.vue'
import { auth, restoreSession } from './store/auth'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    // Public website — no authentication
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: {
        layout: 'public',
        title: 'Welcome'
      }
    },

    // Phone and SMS authentication
    {
      path: '/auth',
      name: 'auth',
      component: Auth,
      meta: {
        layout: 'auth',
        title: 'Verify your phone'
      }
    },

    // Customer dashboard
    {
      path: '/portal',
      component: DashboardLayout,
      redirect: '/dashboard',

      meta: {
        layout: 'dashboard',
        requiresAuth: true
      },

      children: [
        {
          path: '/dashboard',
          name: 'dashboard',
          component: Dashboard,
          meta: { title: 'Dashboard' }
        },
        {
          path: '/book',
          name: 'book',
          component: Book,
          meta: { title: 'Reserve a table' }
        },
        {
          path: '/my-booking',
          name: 'my-booking',
          component: MyBooking,
          meta: { title: 'My reservations' }
        }
      ]
    },

    // Staff page
    {
      path: '/admin-booking',
      name: 'admin',
      component: AdminBooking,
      meta: {
        layout: 'admin',
        title: 'Staff bookings',
        admin: true
      }
    },

    // Unknown pages return to homepage
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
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

  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach(async (to) => {
  // Public homepage never requires authentication
  if (to.meta.layout === 'public') {
    return true
  }

  // Restore session only when needed
  if (to.meta.requiresAuth || to.name === 'auth') {
    if (!auth.ready) {
      await restoreSession()
    }
  }

  const verified = Boolean(
    auth.user?.verified && auth.user?.phone
  )

  // Protect customer dashboard
  if (to.meta.requiresAuth && !verified) {
    return { name: 'auth' }
  }

  // Already logged in
  if (to.name === 'auth' && verified) {
    return { name: 'dashboard' }
  }

  return true
})

export default router
  scrollBehavior: () => ({ top: 0, behavior: "smooth" }),
});
