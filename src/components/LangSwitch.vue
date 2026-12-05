<script setup>
import { lang, setLang, t } from "../i18n.js";

const languages = [
  { code: "so", name: "So" },
  { code: "en", name: "En" },
];
</script>

<template>
  <div class="language-switch ]" role="group" :aria-label="t('switchLabel')">
    <button
      v-for="language in languages"
      :key="language.code"
      type="button"
      :lang="language.code"
      :aria-pressed="lang === language.code"
      @click="setLang(language.code)"
    >
      {{ language.name }}
    </button>
  </div>
</template>

<style scoped>
.language-switch {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 3px;
  padding: 3px;
  border: 1px solid #e6c9a060;
  border-radius: 999px;
  background: #1d0b0bd9;
}
.language-switch button {
  min-height: 36px;
  padding: 5px 10px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #f4e7ce;
  font:
    700 0.74rem/1.2 system-ui,
    sans-serif;
  cursor: pointer;
}
.language-switch button:hover {
  background: #673031;
}
.language-switch button[aria-pressed="true"] {
  background: #e6c9a0;
  color: #38171a;
}
.language-switch button:focus-visible {
  outline: 2px solid #f4e7ce;
  outline-offset: 2px;
}
</style>
