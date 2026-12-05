<template>
  <footer class="foot">
    <div class="wrap row">
      <div>
        <p class="brand">MORLA <span>Dining</span></p>
        <p class="muted">{{ RESTAURANT.tagline }}</p>
      </div>
      <address>
        <p>{{ RESTAURANT.address }}</p>
        <p><a :href="'tel:' + RESTAURANT.phone.replace(/\s/g, '')">{{ RESTAURANT.phone }}</a></p>
        <p><a :href="'mailto:' + RESTAURANT.email">{{ RESTAURANT.email }}</a></p>
      </address>
    </div>
    <p class="wrap copy muted">© {{ new Date().getFullYear() }} Morla Dining</p>
  </footer>
</template>
<script setup>
import { RESTAURANT } from '../config'
</script>
<style scoped>
.foot { background: var(--maroon-950); padding: 4rem 0 2rem; }
.row { display: flex; justify-content: space-between; gap: 2rem; flex-wrap: wrap; }
.brand { font-family: var(--display); font-size: 1.8rem; letter-spacing: .12em; }
.brand span { font-size: 1rem; letter-spacing: .3em; opacity: .7; margin-left: .4rem; }
address { font-style: normal; display: grid; gap: .3rem; }
address a:hover { color: var(--gold-bright); }
.muted { opacity: .6; }
.copy { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid rgba(241,221,184,.12); font-size: .9rem; }
</style>
