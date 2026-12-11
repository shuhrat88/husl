<script setup>
import heroLogo from '../assets/logo/husl-logo-hero.png';
import { links } from '../config';
import SocialLinks from '../components/SocialLinks.vue';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

// The catalog address lives in config.js; without it the button scrolls to the on-page assortment.
const catalogHref = links.catalog || '#assortment';
const catalogExternal = Boolean(links.catalog);
</script>

<template>
  <section id="top" class="hero">
    <!-- Soft studio light behind the logo; fades out so the next section needs no hard edge. -->
    <div class="hero__light" aria-hidden="true"></div>

    <div class="container hero__inner">
      <h1 class="hero__brand">
        <img class="hero__logo" :src="heroLogo" alt="HUSL" width="2261" height="490" fetchpriority="high" decoding="async">
        <span class="hero__title">{{ t('hero.title') }}</span>
      </h1>

      <p class="hero__lead">{{ t('hero.description') }}</p>

      <div class="hero__actions">
        <a
          class="btn btn--primary"
          :href="catalogHref"
          :target="catalogExternal ? '_blank' : null"
          :rel="catalogExternal ? 'noopener' : null"
        >{{ t('hero.catalog') }}</a>
        <button class="btn btn--secondary" type="button" data-contact-trigger>{{ t('hero.partner') }}</button>
      </div>
    </div>

    <div class="container hero__social">
      <SocialLinks />
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  display: grid;
  place-items: center;
  min-height: calc(100svh - var(--header-h));
  padding-block: clamp(48px, 8vh, 96px) clamp(72px, 12vh, 144px);
  text-align: center;
}

/* Extra diffused light, a little above centre. Static. */
.hero__light {
  position: absolute;
  inset: -10% 0 -20%;
  pointer-events: none;
  background:
    radial-gradient(ellipse 52% 46% at 50% 42%, rgba(88, 89, 96, 0.26) 0%, rgba(65, 66, 71, 0.14) 45%, rgba(41, 42, 46, 0) 100%);
}

.hero__inner {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero__brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-weight: 500;
}

.hero__logo {
  width: clamp(220px, 40vw, 560px);
  height: auto;
  /* Optical nudge to the right. */
  position: relative;
  left: clamp(6px, 1.5vw, 22px);
  animation: hero-in 1100ms var(--ease) backwards;
}

.hero__title {
  margin-top: clamp(24px, 4vh, 44px);
  color: var(--color-text);
  font-size: clamp(0.8125rem, 0.72rem + 0.4vw, 1rem);
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  animation: hero-in 900ms var(--ease) 350ms backwards;
}

.hero__lead {
  max-width: 30em;
  margin-top: var(--space-4);
  color: var(--color-text-2);
  font-size: clamp(0.9375rem, 0.88rem + 0.25vw, 1.0625rem);
  line-height: 1.6;
  text-wrap: balance;
  animation: hero-in 900ms var(--ease) 550ms backwards;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: clamp(28px, 5vh, 44px);
  animation: hero-in 900ms var(--ease) 750ms backwards;
}

/* Small monochrome social icons in the lower-left corner of the first screen. */
.hero__social {
  position: absolute;
  left: 0;
  right: 0;
  bottom: clamp(12px, 3vh, 28px);
  pointer-events: none;
  animation: hero-in 900ms var(--ease) 950ms backwards;

  :deep(.social-links) {
    margin-left: -12px;
    pointer-events: auto;
  }
}

@keyframes hero-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}

@media (max-width: 479px) {
  .hero__title { letter-spacing: 0.2em; }

  .hero__actions {
    width: 100%;
    max-width: 320px;
    flex-direction: column;

    .btn { width: 100%; }
  }
}
</style>
