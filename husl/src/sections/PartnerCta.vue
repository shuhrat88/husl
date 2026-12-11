<script setup>
import { links, phoneHref } from '../config';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

// WhatsApp when configured; otherwise the phone number the project already published.
const managerHref = links.whatsapp || phoneHref;
const managerExternal = Boolean(links.whatsapp);
</script>

<template>
  <section id="cooperation" class="cta section">
    <div class="container">
      <div v-reveal class="cta__card">
        <div class="cta__copy">
          <h2>{{ t('cta.title') }}</h2>
          <p>{{ t('cta.description') }}</p>
        </div>
        <div class="cta__actions">
          <button class="btn btn--primary" type="button" data-contact-trigger>{{ t('cta.request') }} <span aria-hidden="true">→</span></button>
          <a
            class="link-arrow"
            :href="managerHref"
            :target="managerExternal ? '_blank' : null"
            :rel="managerExternal ? 'noopener' : null"
          >{{ t('cta.manager') }} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.cta__card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: var(--space-7) clamp(32px, 6vw, 96px);
  padding: clamp(32px, 6vw, 88px);
  background: linear-gradient(160deg, rgba(52, 53, 57, 0.5), rgba(32, 33, 37, 0.5));
  border: var(--border);
  border-radius: var(--radius-lg);
}

h2 {
  max-width: 14em;
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

p {
  max-width: 32em;
  margin-top: var(--space-5);
  color: var(--color-text-2);
  font-size: var(--fs-lead);
  line-height: 1.5;
}

.cta__actions {
  display: grid;
  justify-items: start;
  gap: var(--space-5);
}

@media (max-width: 899px) {
  .cta__card {
    grid-template-columns: 1fr;
    align-items: start;
    gap: var(--space-6);
  }
}

@media (max-width: 479px) {
  .cta__actions { justify-items: stretch; }
  .cta__actions .link-arrow { justify-self: start; }
}
</style>
