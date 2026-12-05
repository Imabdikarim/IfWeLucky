
<template>
  <svg
    class="logo-mark"
    viewBox="0 0 64 64"
    :width="size"
    :height="size"
    role="img"
    aria-label="Morla"
  >
    <rect
      width="64"
      height="64"
      rx="14"
      fill="var(--cream)"
    />

    <g
      fill="none"
      stroke="var(--maroon-900)"
      stroke-width="3"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M32 54 V30" />
      <path d="M32 54 C32 40 22 34 12 32" />
      <path d="M32 54 C32 40 42 34 52 32" />
      <path d="M32 30 C26 26 24 20 24 14" />
      <path d="M32 30 C38 26 40 20 40 14" />
      <path d="M32 30 V12" />
    </g>
  </svg>
</template>

<script setup>
defineProps({
  size: {
    type: [Number, String],
    default: 40
  }
})
</script>

<style scoped>
.logo-mark {
  display: block;
  flex-shrink: 0;
  border-radius: 21.875%;
}
</style>
