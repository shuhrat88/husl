<script setup>
import poloFront from '../assets/photos/look-polo-front.webp';
import trousersFront from '../assets/photos/look-trousers-front.webp';
import poloBack from '../assets/photos/look-polo-back.webp';
import trousersBack from '../assets/photos/look-trousers-back.webp';
import { links } from '../config';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

// Only categories that the product photos actually show.
const looks = [
  { id: 'polo-front', src: poloFront, width: 562, height: 702, label: 'assortment.knit', alt: 'assortment.alt.poloFront' },
  { id: 'trousers-front', src: trousersFront, width: 640, height: 800, label: 'assortment.trousers', alt: 'assortment.alt.trousersFront' },
  { id: 'polo-back', src: poloBack, width: 490, height: 612, label: 'assortment.knit', alt: 'assortment.alt.poloBack' },
  { id: 'trousers-back', src: trousersBack, width: 640, height: 800, label: 'assortment.trousers', alt: 'assortment.alt.trousersBack' },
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
              <img :src="look.src" :alt="t(look.alt)" :width="look.width" :height="look.height" loading="lazy" decoding="async">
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
  font-size: var(--fs-h2);
  line-height: 1.05;
  letter-spacing: -0.03em;
}

.looks {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(12px, 2vw, 32px);
  align-items: start;
  margin-top: clamp(32px, 4vw, 56px);
}

/* Editorial stagger: every second card sits lower. */
.look:nth-child(even) {
  margin-top: clamp(24px, 4.5vw, 72px);
}

.look__media {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--color-bg-alt);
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
