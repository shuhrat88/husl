<script setup>
// Monochrome line icons: they take the colour of the surrounding text.
defineProps({ name: { type: String, required: true } });
</script>

<template>
  <svg class="social-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <template v-if="name === 'instagram'">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </template>
    <template v-else-if="name === 'telegram'">
      <line x1="21.5" y1="2.5" x2="10.5" y2="13.5" />
      <polygon points="21.5 2.5 14.5 21.5 10.5 13.5 2.5 9.5 21.5 2.5" />
    </template>
    <template v-else-if="name === 'whatsapp'">
      <path d="M3.2 20.8l1.5-4.7A8.6 8.6 0 1 1 8 19.4z" />
      <path d="M9.2 8.9c.2 2.3 2.6 5 5.1 5.6l1.3-1.3-2-1.1-.9.8c-.9-.5-1.7-1.3-2.1-2.2l.8-.9-1.1-2z" />
    </template>
  </svg>
</template>
