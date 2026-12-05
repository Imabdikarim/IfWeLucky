
import { createRouter, createWebHistory } from 'vue-router'

// Public pages
import Home from './views/Home.vue'
import MenuView from './views/MenuView.vue'
import CheckBooking from './views/CheckBooking.vue'

// Authentication
import Auth from './views/Auth.vue'

// Customer dashboard
import Dashboard from './views/Dashboard.vue'
import Book from './views/Book.vue'
import MyBooking from './views/MyBooking.vue'

// Staff
import AdminBooking from './views/AdminBooking.vue'

// Layout
import DashboardLayout from './layouts/DashboardLayout.vue'

// Authentication store
import { auth, restoreSession } from './store/auth'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    // Public website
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

    // Public booking lookup
    {
      path: '/check-booking',
      name: 'check-booking',
      component: CheckBooking,
      meta: {
        layout: 'public',
        title: 'Check booking'
      }
    },

    // Phone and SMS verification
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

    // Protected customer dashboard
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

    // Staff management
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

    // Unknown routes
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

// Authentication guard
router.beforeEach(async (to) => {

  // Home, menu and check booking are public.
  if (to.meta.layout === 'public') {
    return true
  }

  if (to.meta.requiresAuth || to.name === 'auth') {
    if (!auth.ready) {
      await restoreSession()
    }
  }

  const verified = Boolean(
    auth.user?.verified &&
    auth.user?.phone
  )

  if (to.meta.requiresAuth && !verified) {
    return { name: 'auth' }
  }

  if (to.name === 'auth' && verified) {
    return { name: 'dashboard' }
  }

  return true
})

export default router
