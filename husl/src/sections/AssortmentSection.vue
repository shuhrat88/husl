<script setup>
import blazer from '../assets/photos/cat-blazer.webp';
import outerwear from '../assets/photos/cat-outerwear.webp';
import trousers from '../assets/photos/cat-trousers.webp';
import shirt from '../assets/photos/cat-shirt.webp';
import { links } from '../config';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

// Four different categories of the HUSL range, one product each.
const looks = [
  { id: 'blazer', src: blazer, label: 'assortment.blazers', alt: 'assortment.alt.blazer' },
  { id: 'outerwear', src: outerwear, label: 'assortment.outerwear', alt: 'assortment.alt.outerwear' },
  { id: 'trousers', src: trousers, label: 'assortment.trousers', alt: 'assortment.alt.trousers' },
  { id: 'shirt', src: shirt, label: 'assortment.shirts', alt: 'assortment.alt.shirt' },
];
</script>

<template>
  <section id="assortment" class="assortment section">
    <div class="container">
      <h2 v-reveal>{{ t('assortment.title') }}</h2>

      <ul class="looks">
        <li v-for="(look, index) in looks" :key="look.id" v-reveal="{ delay: (index % 2) * 80 }" class="look">
          <figure>
            <div class="look__media">
              <img :src="look.src" :alt="t(look.alt)" width="720" height="900" loading="lazy" decoding="async">
            </div>
            <figcaption>
              <span class="look__index">{{ String(index + 1).padStart(2, '0') }}</span>
              <span>{{ t(look.label) }}</span>
            </figcaption>
          </figure>
        </li>
      </ul>

      <p v-if="links.catalog" v-reveal class="assortment__more">
        <a class="link-arrow" :href="links.catalog" target="_blank" rel="noopener">{{ t('assortment.catalogLink') }} <span aria-hidden="true">→</span></a>
      </p>
    </div>
  </section>
</template>

<style scoped lang="scss">
h2 {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.looks {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(12px, 2vw, 32px);
  align-items: start;
  margin-top: clamp(20px, 2.4vw, 32px);
}

/* Editorial stagger: every second card sits lower. */
.look:nth-child(even) {
  margin-top: clamp(20px, 3.6vw, 56px);
}

.look__media {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--color-surface);
  border-radius: var(--radius);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform var(--dur-slow) var(--ease);
  }
}

.look:hover .look__media img {
  transform: scale(1.03);
}

figcaption {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  margin-top: var(--space-4);
  font-size: 0.9375rem;
  font-weight: 600;
}

.look__index {
  color: var(--color-text-muted);
  font-size: var(--fs-small);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
}

.assortment__more {
  margin-top: clamp(32px, 4vw, 56px);
}

@media (max-width: 899px) {
  .looks {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .look:nth-child(even) {
    margin-top: var(--space-6);
  }
}

@media (prefers-reduced-motion: reduce) {
  .look:hover .look__media img { transform: none; }
}
</style>
