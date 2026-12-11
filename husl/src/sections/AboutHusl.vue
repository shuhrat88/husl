<script setup>
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <section id="about" class="about section">
    <div class="container">
      <div class="about__intro">
        <h2 v-reveal>{{ t('about.title') }}</h2>
        <p v-reveal="{ delay: 80 }" class="about__text">{{ t('about.description') }}</p>
      </div>

      <div v-reveal class="about__geo">
        <h3>{{ t('geography.label') }}</h3>
        <ul>
          <li v-for="country in t('geography.countries')" :key="country">{{ country }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.about {
  background: var(--color-bg-alt);
  border-block: var(--border);
}

.about__intro {
  display: grid;
  grid-template-columns: minmax(0, 45fr) minmax(0, 55fr);
  gap: clamp(32px, 6vw, 112px);
  align-items: start;
}

h2 {
  font-size: var(--fs-h2);
  line-height: 1.05;
  letter-spacing: -0.03em;
}

.about__text {
  max-width: 34em;
  color: var(--color-text-2);
  font-size: var(--fs-lead);
  line-height: 1.55;
}

.about__geo {
  margin-top: clamp(40px, 6vw, 88px);
  padding-top: var(--space-6);
  border-top: var(--border);
}

h3 {
  color: var(--color-text-muted);
  font-size: var(--fs-small);
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

/* One typographic line of countries, wrapping on narrow screens. */
.about__geo ul {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) 0;
  margin-top: var(--space-5);
  font-size: clamp(1.125rem, 0.8rem + 1.2vw, 1.75rem);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.about__geo li:not(:last-child)::after {
  content: "/";
  margin-inline: 0.7em;
  color: var(--color-line-strong);
  font-weight: 400;
}

@media (max-width: 899px) {
  .about__intro {
    grid-template-columns: 1fr;
    gap: var(--space-5);
  }
}
</style>
