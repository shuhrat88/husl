<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import huslLogo from '../assets/logo/husl-logo.png';
import { useI18n } from '../composables/useI18n';
import { links } from '../config';
import LanguageSwitcher from './LanguageSwitcher.vue';

const { t } = useI18n();

// The catalog entry is external and comes from config.js; it is dropped when no address is set.
const navItems = [
  ...(links.catalog ? [{ href: links.catalog, key: 'nav.catalog', external: true }] : []),
  { href: '#assortment', key: 'nav.assortment' },
  { href: '#about', key: 'nav.about' },
  { href: '#cooperation', key: 'nav.partnership' },
];

const menuOpen = ref(false);
const scrolled = ref(false);
const onScroll = () => { scrolled.value = window.scrollY > 24; };
const toggleMenu = () => { menuOpen.value = !menuOpen.value; };
const closeMenu = () => { menuOpen.value = false; };

const onKeydown = (event) => {
  if (event.key === 'Escape') closeMenu();
};

// The menu only exists below 900px; reset it when the window grows past that.
const wide = typeof window !== 'undefined' ? window.matchMedia('(min-width: 900px)') : null;
const onBreakpoint = (event) => { if (event.matches) closeMenu(); };

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  wide?.addEventListener('change', onBreakpoint);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('scroll', onScroll);
  wide?.removeEventListener('change', onBreakpoint);
});
</script>

<template>
  <header class="site-header" :class="{ 'is-open': menuOpen, 'is-scrolled': scrolled }">
    <div class="container site-header__bar">
      <a class="site-header__logo" href="/" aria-label="HUSL">
        <img :src="huslLogo" alt="HUSL" width="350" height="86">
      </a>

      <nav class="site-header__nav" :aria-label="t('nav.label')">
        <a v-for="item in navItems" :key="item.href" :href="item.href" :target="item.external ? '_blank' : null" :rel="item.external ? 'noopener' : null">{{ t(item.key) }}</a>
      </nav>

      <div class="site-header__tools">
        <LanguageSwitcher class="site-header__lang" />
        <button class="btn btn--secondary btn--sm site-header__cta" type="button" data-contact-trigger>{{ t('nav.contact') }}</button>
        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? t('nav.closeMenu') : t('nav.menu')"
          @click="toggleMenu"
        >
          <span></span><span></span>
        </button>
      </div>
    </div>

    <div id="mobile-menu" class="mobile-menu">
      <div class="mobile-menu__clip">
        <div class="container mobile-menu__inner">
          <nav :aria-label="t('nav.label')">
            <a v-for="item in navItems" :key="item.href" :href="item.href" :target="item.external ? '_blank' : null" :rel="item.external ? 'noopener' : null" @click="closeMenu">{{ t(item.key) }}</a>
          </nav>
          <div class="mobile-menu__foot">
            <LanguageSwitcher />
            <button class="btn btn--primary" type="button" data-contact-trigger @click="closeMenu">{{ t('nav.contact') }}</button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: transparent;
  border-bottom: 1px solid transparent;
  transition: background-color var(--dur) var(--ease), border-color var(--dur) var(--ease);

  /* Over the hero the bar is see-through; once the page scrolls it becomes a dark, quiet strip. */
  &.is-scrolled,
  &.is-open {
    background: rgba(25, 26, 29, 0.92);
    border-bottom-color: rgba(52, 53, 57, 0.7);
  }
}

.site-header__bar {
  display: flex;
  align-items: center;
  gap: var(--space-6);
  height: var(--header-h);
}

.site-header__logo {
  display: block;
  flex: none;
  line-height: 0;

  img {
    width: 84px;
    height: auto;
    opacity: 0.92;
  }
}

.site-header__nav {
  display: flex;
  flex: 1;
  justify-content: center;
  gap: clamp(24px, 3.2vw, 48px);

  a {
    padding: var(--space-2) 0;
    color: var(--color-text-2);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    transition: color var(--dur-fast) var(--ease);

    &:hover { color: var(--color-text); }
  }
}

.site-header__tools {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  margin-left: auto;
}

.menu-toggle {
  display: none;
  position: relative;
  width: 44px;
  height: 44px;
  background: transparent;
  border: 1px solid var(--color-line-strong);
  border-radius: var(--radius);

  span {
    position: absolute;
    left: 12px;
    right: 12px;
    height: 1.5px;
    background: var(--color-text);
    transition: transform var(--dur) var(--ease), top var(--dur) var(--ease);
  }

  span:first-child { top: 17px; }
  span:last-child { top: 25px; }

  &[aria-expanded="true"] {
    span:first-child { top: 21px; transform: rotate(45deg); }
    span:last-child { top: 21px; transform: rotate(-45deg); }
  }
}

/* Mobile menu: collapses to zero height and slides open. */
.mobile-menu {
  display: none;
}

@media (max-width: 899px) {
  .site-header__nav,
  .site-header__lang,
  .site-header__cta { display: none; }

  .site-header__logo img { width: 80px; }
  .menu-toggle { display: block; }

  .mobile-menu {
    display: grid;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    grid-template-rows: 0fr;
    visibility: hidden;
    background: rgba(25, 26, 29, 0.97);
    border-bottom: var(--border);
    transition:
      grid-template-rows var(--dur) var(--ease),
      visibility 0s linear var(--dur);
  }

  .is-open .mobile-menu {
    grid-template-rows: 1fr;
    visibility: visible;
    transition: grid-template-rows var(--dur) var(--ease), visibility 0s;
  }

  .mobile-menu__clip { overflow: hidden; }

  .mobile-menu__inner {
    display: grid;
    gap: var(--space-5);
    padding-block: var(--space-4) var(--space-6);

    nav { display: grid; }

    nav a {
      padding: var(--space-4) 0;
      border-bottom: var(--border);
      font-size: 1.25rem;
      font-weight: 600;
      letter-spacing: -0.01em;
    }
  }

  .mobile-menu__foot {
    display: grid;
    gap: var(--space-4);
    justify-items: start;

    .btn { width: 100%; }
  }
}
</style>
