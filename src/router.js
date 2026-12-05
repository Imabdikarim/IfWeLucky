
import { createRouter, createWebHistory } from 'vue-router'

// Public pages
import Home from './views/Home.vue'
import MenuView from './views/MenuView.vue'

// Authentication
import Auth from './views/Auth.vue'

// Customer pages
import Dashboard from './views/Dashboard.vue'
import Book from './views/Book.vue'
import MyBooking from './views/MyBooking.vue'

// Staff pages
import AdminBooking from './views/AdminBooking.vue'

// Layouts
import DashboardLayout from './layouts/DashboardLayout.vue'

// Authentication store
import { auth, restoreSession } from './store/auth'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    // =====================================
    // PUBLIC WEBSITE
    // =====================================
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: {
        layout: 'public',
        title: 'Welcome'
      }
    },

    {
      path: '/menu',
      name: 'menu',
      component: MenuView,
      meta: {
        layout: 'public',
        title: 'Our menu'
      }
    },

    // =====================================
    // PHONE & SMS AUTHENTICATION
    // =====================================
    {
      path: '/auth',
      name: 'auth',
      component: Auth,
      meta: {
        layout: 'auth',
        title: 'Verify your phone',
        bare: true
      }
    },

    // =====================================
    // CUSTOMER DASHBOARD
    // =====================================
    {
      path: '/portal',
      component: DashboardLayout,
      redirect: { name: 'dashboard' },

      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        bare: true
      },

      children: [
        {
          path: '/dashboard',
          name: 'dashboard',
          component: Dashboard,
          meta: {
            title: 'Dashboard'
          }
        },

        {
          path: '/book',
          name: 'book',
          component: Book,
          meta: {
            title: 'Reserve a table'
          }
        },

        {
          path: '/my-booking',
          name: 'my-booking',
          component: MyBooking,
          meta: {
            title: 'My reservations'
          }
        }
      ]
    },

    // =====================================
    // STAFF MANAGEMENT
    // =====================================
    {
      path: '/admin-booking',
      name: 'admin',
      component: AdminBooking,
      meta: {
        layout: 'admin',
        title: 'Staff bookings',
        admin: true,
        bare: true
      }
    },

    // =====================================
    // FALLBACK ROUTE
    // =====================================
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'home' }
    }
  ],

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }

    return {
      top: 0,
      behavior: 'smooth'
    }
  }
})

// =====================================
// AUTHENTICATION GUARD
// =====================================

router.beforeEach(async (to) => {
  // Public pages are accessible without login.
  if (to.meta.layout === 'public') {
    return true
  }

  // Restore authentication only when required.
  if (to.meta.requiresAuth || to.name === 'auth') {
    if (!auth.ready) {
      await restoreSession()
    }
  }

  const verified = Boolean(
    auth.user?.verified && auth.user?.phone
  )

  // Redirect unverified customers to authentication.
  if (to.meta.requiresAuth && !verified) {
    return { name: 'auth' }
  }

  // Verified customers go directly to the dashboard.
  if (to.name === 'auth' && verified) {
    return { name: 'dashboard' }
  }

  return true
})

export default router
