<script setup>
import { LOCALES, useI18n } from '../composables/useI18n';

const { locale, setLocale, t } = useI18n();
</script>

<template>
  <div class="language-switcher" role="group" :aria-label="t('nav.language')">
    <button
      v-for="code in LOCALES"
      :key="code"
      type="button"
      :class="{ 'is-active': locale === code }"
      :aria-pressed="locale === code"
      @click="setLocale(code)"
    >{{ code }}</button>
  </div>
</template>

<style scoped lang="scss">
.language-switcher {
  display: flex;
  align-items: center;
  gap: 2px;
}

button {
  min-width: 36px;
  min-height: 36px;
  padding: 0 6px;
  background: transparent;
  border: 0;
  border-radius: var(--radius);
  color: var(--color-text-muted);
  font-size: var(--fs-small);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: color var(--dur-fast) var(--ease), background-color var(--dur-fast) var(--ease);

  &:hover { color: var(--color-text); }

  &.is-active {
    color: var(--color-text);
    background: var(--color-surface);
  }
}
</style>
