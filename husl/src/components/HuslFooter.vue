<script setup>
import huslLogo from '../assets/logo/husl-logo.png';
import { contacts, links, phoneHref } from '../config';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

const socials = [
  { href: links.instagram, key: 'footer.instagram' },
  { href: links.whatsapp, key: 'footer.whatsapp' },
].filter((item) => item.href);
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div class="site-footer__brand">
          <img :src="huslLogo" alt="HUSL" width="350" height="86" loading="lazy">
          <p>{{ t('footer.tagline') }}</p>
        </div>

        <nav class="site-footer__nav" :aria-label="t('nav.label')">
          <a v-if="links.catalog" :href="links.catalog" target="_blank" rel="noopener">{{ t('footer.catalog') }}</a>
          <a href="#assortment">{{ t('nav.assortment') }}</a>
          <a href="#about">{{ t('nav.about') }}</a>
          <a href="#cooperation">{{ t('nav.partnership') }}</a>
        </nav>

        <address class="site-footer__contacts">
          <a :href="phoneHref">{{ contacts.phone }}</a>
          <span>{{ t('footer.location') }}</span>
          <span v-if="socials.length" class="site-footer__social">
            <a v-for="item in socials" :key="item.key" :href="item.href" target="_blank" rel="noopener">{{ t(item.key) }}</a>
          </span>
        </address>
      </div>

      <small>{{ t('footer.rights') }}</small>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.site-footer {
  padding-block: clamp(40px, 5vw, 64px) var(--space-6);
  border-top: var(--border);
}

.site-footer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--space-6);
}

.site-footer__brand {
  img {
    width: 108px;
    height: auto;
  }

  p {
    margin-top: var(--space-3);
    color: var(--color-text-2);
    font-size: var(--fs-small);
  }
}

.site-footer__nav,
.site-footer__contacts {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  font-size: 0.9375rem;
  font-style: normal;

  a {
    justify-self: start;
    color: var(--color-text);
    transition: color var(--dur-fast) var(--ease);

    &:hover { color: var(--color-accent); }
  }

  span { color: var(--color-text-2); }
}

.site-footer__social {
  display: flex;
  gap: var(--space-5);
}

small {
  display: block;
  margin-top: clamp(32px, 4vw, 48px);
  padding-top: var(--space-5);
  border-top: var(--border);
  color: var(--color-text-muted);
  font-size: var(--fs-small);
}

@media (max-width: 899px) {
  .site-footer__grid {
    grid-template-columns: 1fr 1fr;
  }

  .site-footer__brand { grid-column: 1 / -1; }
}

@media (max-width: 479px) {
  .site-footer__grid { grid-template-columns: 1fr; }
}
</style>
