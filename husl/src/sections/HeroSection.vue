<script setup>
import heroImage from '../assets/photos/hero-navy-polo.webp';
import { links } from '../config';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

// Opens the existing catalog when one is configured; otherwise shows the on-page assortment.
const catalogHref = links.catalog || '#assortment';
const catalogExternal = Boolean(links.catalog);
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero__grid">
      <div class="hero__copy">
        <h1>{{ t('hero.title') }}</h1>
        <p class="hero__lead">{{ t('hero.description') }}</p>
        <div class="hero__actions">
          <a
            class="btn btn--primary"
            :href="catalogHref"
            :target="catalogExternal ? '_blank' : null"
            :rel="catalogExternal ? 'noopener' : null"
          >{{ t('hero.catalog') }} <span aria-hidden="true">→</span></a>
          <button class="btn btn--secondary" type="button" data-contact-trigger>{{ t('hero.partner') }}</button>
        </div>
      </div>

      <figure class="hero__media">
        <img :src="heroImage" :alt="t('hero.photoAlt')" width="640" height="782" fetchpriority="high" decoding="async">
      </figure>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 45fr) minmax(0, 55fr);
  align-items: center;
  gap: clamp(32px, 6vw, 112px);
  padding-block: clamp(32px, 5vw, 80px);
}

.hero__copy > * {
  animation: hero-in var(--dur-slow) var(--ease) both;

  &:nth-child(2) { animation-delay: 60ms; }
  &:nth-child(3) { animation-delay: 120ms; }
}

h1 {
  font-size: var(--fs-display);
  line-height: 1.02;
  letter-spacing: -0.035em;
}

.hero__lead {
  max-width: 30em;
  margin-top: var(--space-5);
  color: var(--color-text-2);
  font-size: var(--fs-lead);
  line-height: 1.5;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.hero__media {
  aspect-ratio: 4 / 5;
  max-height: calc(100svh - var(--header-h) - 64px);
  min-height: 360px;
  width: 100%;
  overflow: hidden;
  background: var(--color-bg-alt);
  border-radius: var(--radius);
  animation: hero-in var(--dur-slow) var(--ease) 100ms both;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 40%;
  }
}

@keyframes hero-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@media (max-width: 899px) {
  .hero__grid {
    grid-template-columns: 1fr;
    gap: var(--space-6);
    padding-block: var(--space-6) var(--space-7);
  }

  .hero__media {
    max-height: none;
    min-height: 0;
    aspect-ratio: 4 / 4.4;
  }
}

@media (max-width: 479px) {
  .hero__actions {
    flex-direction: column;

    .btn { width: 100%; }
  }
}
</style>
