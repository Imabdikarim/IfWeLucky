<template>
  <header class="nav" :class="{ solid: scrolled }">
    <div class="wrap bar">
      <RouterLink to="/" class="brand" aria-label="Morla Dining home">
        <LogoMark :size="38" />
        <span class="name">MORLA</span>
      </RouterLink>

      <nav :class="{ open }" aria-label="Main">
        <RouterLink to="/" @click="open = false">Home</RouterLink>
        <RouterLink to="/menu" @click="open = false">Menu</RouterLink>

        <RouterLink to="/my-booking" @click="open = false"
          >My booking</RouterLink
        >
        <RouterLink to="/check-booking"> Check booking </RouterLink>
        <RouterLink to="/admin-booking" @click="open = false">Staff</RouterLink>
        <RouterLink to="/book" class="btn small" @click="open = false"
          >Book a table</RouterLink
        >
        <div class="home-language"><LangSwitch /></div>
      </nav>

      <button
        class="burger"
        :class="{ open }"
        @click="open = !open"
        :aria-expanded="open"
        aria-label="Menu"
      >
        <i></i><i></i>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";
import LogoMark from "./LogoMark.vue";
import { useScrollY } from "../composables";
import LangSwitch from "./LangSwitch.vue";

const open = ref(false);
const scrolled = ref(false);
useScrollY((y) => (scrolled.value = y > 30));
</script>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  transition:
    background 0.4s,
    backdrop-filter 0.4s,
    box-shadow 0.4s;
  animation: drop 0.9s var(--ease) 0.1s both;
}
.nav.solid {
  background: rgba(35, 13, 15, 0.82);
  backdrop-filter: blur(14px);
  box-shadow: 0 1px 0 rgba(241, 221, 184, 0.12);
}
.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 76px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.name {
  font-family: var(--display);
  font-size: 1.7rem;
  letter-spacing: 0.12em;
  font-weight: 500;
}
nav {
  display: flex;
  align-items: center;
  gap: 2rem;
}
nav a:not(.btn) {
  position: relative;
  opacity: 0.85;
  padding: 0.3rem 0;
  transition: opacity 0.3s;
}
nav a:not(.btn)::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--gold-bright);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s var(--ease);
}
nav a:not(.btn):hover,
nav a.router-link-exact-active:not(.btn) {
  opacity: 1;
}
nav a:not(.btn):hover::after,
nav a.router-link-exact-active:not(.btn)::after {
  transform: scaleX(1);
}
.burger {
  display: none;
  background: none;
  border: 0;
  width: 44px;
  height: 44px;
  position: relative;
  cursor: pointer;
}
.burger i {
  position: absolute;
  left: 10px;
  right: 10px;
  height: 2px;
  background: var(--cream);
  transition:
    transform 0.4s var(--ease),
    top 0.4s var(--ease);
}
.burger i:first-child {
  top: 17px;
}
.burger i:last-child {
  top: 25px;
}
.burger.open i:first-child {
  top: 21px;
  transform: rotate(45deg);
}
.burger.open i:last-child {
  top: 21px;
  transform: rotate(-45deg);
}
@keyframes drop {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
}
@media (max-width: 760px) {
  .burger {
    display: block;
  }
  nav {
    position: fixed;
    inset: 76px 0 auto 0;
    flex-direction: column;
    gap: 1.2rem;
    padding: 2rem;
    background: var(--maroon-950);
    clip-path: inset(0 0 100% 0);
    transition: clip-path 0.6s var(--ease);
  }
  nav.open {
    clip-path: inset(0 0 0 0);
  }
}
</style>
