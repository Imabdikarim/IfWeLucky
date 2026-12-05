<template>
  <NavBar v-if="!bare" />
  <RouterView v-slot="{ Component, route }">
    <Transition name="page" mode="out-in">
      <component :is="Component" :key="route.path" />
    </Transition>
  </RouterView>
  <SiteFooter v-if="!bare" />
</template>

<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import SiteFooter from './components/SiteFooter.vue'

const route = useRoute()
const bare = computed(() => false)
watch(() => route.meta.title, (t) => { document.title = t ? `${t} | Morla Dining` : 'Morla Dining | Reserve a table' }, { immediate: true })
</script>
