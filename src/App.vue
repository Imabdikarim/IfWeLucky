
<template>
  <div class="app-shell" :class="`layout-${layout}`">

    <NavBar v-if="isPublic" />

    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>

    <SiteFooter v-if="isPublic" />

  </div>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'

import NavBar from './components/NavBar.vue'
import SiteFooter from './components/SiteFooter.vue'

const route = useRoute()

const layout = computed(
  () => route.meta.layout || 'public'
)

const isPublic = computed(
  () => layout.value === 'public'
)

watch(
  () => route.meta.title,
  (title) => {
    document.title = title
      ? `${title} | Morla Dining`
      : 'Morla Dining'
  },
  { immediate: true }
)
</script>

<style>
.app-shell {
  width: 100%;
  min-height: 100svh;
}

.layout-public {
  background: var(--maroon-900);
  color: var(--cream);
}

.layout-auth {
  background: #140406;
  color: #f4efe8;
}

.layout-dashboard {
  background: #f4efe8;
  color: #4a1015;
}

.page-enter-active,
.page-leave-active {
  transition: opacity .25s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}
</style>
