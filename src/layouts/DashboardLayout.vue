
<template>
  <div class="dashboard-shell">
    <header class="topbar">
      <div class="topbar-inner">
        <button class="mobile-toggle" @click="open = !open"
                aria-label="Toggle menu">
          <Menu :size="23" />
        </button>

        <RouterLink to="/" class="logo">
          MORLA
          <small>DINING</small>
        </RouterLink>

        <div class="top-actions">
          <a :href="'tel:' + RESTAURANT.phone" aria-label="Contact">
            <Headphones :size="20" />
          </a>

          <button @click="signOut" aria-label="Sign out">
            <LogOut :size="20" />
          </button>

          <div class="profile">
            <div class="profile-text">
              <small>Welcome back</small>
              <strong>{{ auth.user?.phone }}</strong>
              <small>Verified customer</small>
            </div>
            <div class="avatar">
              <UserRound :size="21" />
            </div>
          </div>
        </div>
      </div>
    </header>

    <div v-if="open" class="overlay" @click="open = false"></div>

    <div class="workspace">
      <aside class="sidebar" :class="{ open }">
        <div v-for="group in navigation" :key="group.title"
             class="nav-group">

          <p class="nav-label">{{ group.title }}</p>

          <RouterLink
            v-for="item in group.items"
            :key="item.to"
            :to="item.to"
            class="nav-link"
            active-class="active"
            @click="open = false"
          >
            <component :is="item.icon" :size="18" />
            <span>{{ item.label }}</span>
            <ChevronRight class="arrow" :size="15" />
          </RouterLink>
        </div>

        <div class="sidebar-bottom">
          <button class="nav-link logout" @click="signOut">
            <LogOut :size="18" />
            Sign out
          </button>

          <div class="brand-card">
            <div class="brand-icon">
              <Utensils :size="22" />
            </div>
            <div>
              <strong>Morla Dining</strong>
              <small>Your table is waiting</small>
            </div>
          </div>

          <footer>© {{ year }} Morla Dining</footer>
        </div>
      </aside>

    <main class="content">
  <RouterView v-slot="{ Component, route }">
    <Transition name="dashboard-page" mode="out-in">
      <component :is="Component" :key="route.path" />
    </Transition>
  </RouterView>
</main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  LayoutDashboard, CalendarPlus, CalendarDays,
  UserRound, Headphones, LogOut, ChevronRight,
  Menu, Utensils
} from 'lucide-vue-next'

import { RESTAURANT } from '../config'
import { auth, logout } from '../store/auth'

const router = useRouter()
const open = ref(false)
const year = new Date().getFullYear()

const navigation = [
  {
    title: 'Workspace',
    items: [
      {
        label: 'Dashboard',
        to: '/dashboard',
        icon: LayoutDashboard
      },
      {
        label: 'Book a table',
        to: '/book',
        icon: CalendarPlus
      },
      {
        label: 'My reservations',
        to: '/my-booking',
        icon: CalendarDays
      }
    ]
  }
]

async function signOut() {
  try {
    await logout()
    await router.replace('/auth')
  } catch {
    alert('Unable to sign out. Please try again.')
  }
}
</script>

<style scoped>
.dashboard-shell {
  --wine: var(--maroon-900, #4a1015);
  --wine-light: var(--maroon-700, #6a1f25);
  --accent: var(--gold-bright, #e6c978);
  --surface: #fffaf2;
  min-height: 100svh;
  background: #f4efe8;
  color: var(--wine);
}

.topbar {
  height: 76px;
  background: var(--wine);
  color: #f4efe8;
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: 1px solid #e6c97833;
}

.topbar-inner {
  max-width: 1180px;
  height: 100%;
  margin: auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-family: var(--display, Georgia);
  color: var(--accent);
  font-size: 24px;
  letter-spacing: 5px;
  line-height: 1;
  text-decoration: none;
}

.logo small {
  display: block;
  text-align: center;
  font-size: 9px;
  letter-spacing: 6px;
  margin-top: 6px;
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 24px;
}

.top-actions button,
.top-actions a,
.mobile-toggle {
  background: none;
  border: none;
  color: var(--accent);
  cursor: pointer;
}

.profile {
  display: flex;
  align-items: center;
  gap: 12px;
  border-left: 1px solid #e6c97833;
  padding-left: 24px;
}

.profile-text {
  display: grid;
  text-align: right;
  gap: 3px;
  font-size: 12px;
}

.profile-text small {
  font-size: 10px;
  opacity: .65;
}

.avatar {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  background: var(--accent);
  color: var(--wine);
  border-radius: 50%;
}

.workspace {
  width: min(1100px, calc(100% - 48px));
  display: grid;
  grid-template-columns: 265px minmax(0, 1fr);
  align-items: start;
  gap: 24px;
  margin: 32px auto;
}

.sidebar {
  position: sticky;
  top: 108px;
  min-height: calc(100svh - 140px);
  background: var(--wine);
  color: #f4efe8;
  border-radius: 16px;
  padding: 18px 14px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 8px 24px #4a101509;
}

.nav-group {
  margin-bottom: 24px;
}

.nav-label {
  margin: 10px 12px 12px;
  color: #e6c9a0;
  opacity: .75;
  text-transform: uppercase;
  letter-spacing: 1.8px;
  font-size: 10px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 13px 12px;
  margin-bottom: 5px;
  color: inherit;
  border: 1px solid transparent;
  border-radius: 9px;
  text-decoration: none;
  font-size: 13px;
  transition: .2s ease;
}

.nav-link:hover {
  background: #ffffff09;
}

.nav-link.active {
  background: var(--accent);
  color: var(--wine);
  font-weight: 600;
}

.arrow {
  margin-left: auto;
  opacity: 0;
}

.active .arrow {
  opacity: 1;
}

.sidebar-bottom {
  margin-top: auto;
}

.logout {
  background: none;
  cursor: pointer;
  margin-bottom: 20px;
}

.brand-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--wine-light);
  padding: 12px;
  border: 1px solid #e6c97822;
  border-radius: 12px;
}

.brand-icon {
  width: 38px;
  height: 38px;
  background: var(--accent);
  color: var(--wine);
  display: grid;
  place-items: center;
  border-radius: 10px;
}

.brand-card strong,
.brand-card small {
  display: block;
}

.brand-card strong {
  font-size: 13px;
}

.brand-card small {
  font-size: 10px;
  opacity: .65;
  margin-top: 5px;
}

.sidebar footer {
  text-align: center;
  font-size: 10px;
  opacity: .55;
  padding-top: 14px;
}

.content {
  min-width: 0;
  min-height: calc(100svh - 140px);
  padding: 30px;
  background: var(--surface);
  border: 1px solid #e9dcc4;
  border-radius: 16px;
}

.mobile-toggle {
  display: none;
}

.overlay {
  display: none;
}

@media (max-width: 760px) {
  .workspace {
    grid-template-columns: 1fr;
    width: calc(100% - 28px);
    margin: 16px auto;
  }

  .content {
    padding: 20px;
    min-height: calc(100svh - 110px);
  }

  .mobile-toggle {
    display: block;
  }

  .sidebar {
    position: fixed;
    top: 76px;
    bottom: 0;
    left: 0;
    width: 265px;
    z-index: 50;
    border-radius: 0 16px 16px 0;
    overflow-y: auto;
    transform: translateX(-110%);
    transition: transform .3s ease;
  }

  .sidebar.open {
    transform: translateX(0);
  }
.dashboard-page-enter-active,
.dashboard-page-leave-active {
  transition: opacity .2s ease, transform .2s ease;
}

.dashboard-page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.dashboard-page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
  .overlay {
    display: block;
    position: fixed;
    inset: 76px 0 0;
    background: #14040688;
    z-index: 45;
  }

  .profile-text {
    display: none;
  }

  .profile {
    padding-left: 0;
    border: 0;
  }

  .top-actions {
    gap: 12px;
  }

  .topbar-inner {
    padding: 0 16px;
  }
}
</style>
