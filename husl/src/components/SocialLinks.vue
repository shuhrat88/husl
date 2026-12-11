<script setup>
import { socials } from '../config';
import SocialIcon from './SocialIcon.vue';

// icons: round icon-only links (hero). text: icon + name (footer).
defineProps({ variant: { type: String, default: 'icons' } });
</script>

<template>
  <ul v-if="socials.length" class="social-links" :class="`social-links--${variant}`">
    <li v-for="item in socials" :key="item.id">
      <a :href="item.href" target="_blank" rel="noopener noreferrer" :aria-label="variant === 'icons' ? item.label : null">
        <SocialIcon :name="item.id" />
        <span v-if="variant === 'text'">{{ item.label }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.social-links {
  display: flex;
  align-items: center;
}

.social-links a {
  display: inline-flex;
  align-items: center;
  color: var(--color-text-2);
  transition: color var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease);

  &:hover { color: var(--color-text); }
}

.social-links--icons {
  gap: var(--space-2);

  a {
    justify-content: center;
    width: 44px;
    height: 44px;
  }
}

.social-links--text {
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);

  a { gap: var(--space-2); font-size: 0.9375rem; }
}
</style>
