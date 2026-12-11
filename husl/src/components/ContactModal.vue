<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { socials } from '../config';
import { useI18n } from '../composables/useI18n';
import SocialIcon from './SocialIcon.vue';

// Any element with data-contact-trigger opens this window (header, hero, partnership block).
const isOpen = ref(false);
const dialog = ref(null);
const { t } = useI18n();

let lastTrigger = null;

const open = (trigger) => {
  lastTrigger = trigger || null;
  isOpen.value = true;
};

const close = () => {
  isOpen.value = false;
};

watch(isOpen, async (value) => {
  document.body.style.overflow = value ? 'hidden' : '';
  document.getElementById('app')?.toggleAttribute('inert', value);
  if (value) {
    await nextTick();
    dialog.value?.querySelector('a, button')?.focus();
  } else if (lastTrigger?.closest('.mobile-menu')) {
    // The menu is closed by now, so its buttons can no longer take focus.
    document.querySelector('.menu-toggle')?.focus();
  } else {
    lastTrigger?.focus?.();
  }
});

const handleClick = (event) => {
  const trigger = event.target.closest('[data-contact-trigger]');
  if (trigger) open(trigger);
};

const handleKeydown = (event) => {
  if (!isOpen.value) return;
  if (event.key === 'Escape') close();
  if (event.key !== 'Tab' || !dialog.value) return;

  // Keep keyboard focus inside the dialog.
  const items = [...dialog.value.querySelectorAll('a[href], button:not([disabled])')];
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
};

onMounted(() => {
  document.addEventListener('click', handleClick);
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClick);
  window.removeEventListener('keydown', handleKeydown);
  document.body.style.overflow = '';
  document.getElementById('app')?.removeAttribute('inert');
});
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="contact-modal" role="presentation" @click.self="close">
      <section ref="dialog" class="contact-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
        <button class="contact-modal__close" type="button" :aria-label="t('modal.close')" @click="close">
          <span aria-hidden="true">×</span>
        </button>

        <h2 id="contact-modal-title">{{ t('modal.title') }}</h2>
        <p class="contact-modal__lead">{{ t('modal.description') }}</p>

        <ul class="contact-modal__list">
          <li v-for="item in socials" :key="item.id">
            <a :href="item.href" target="_blank" rel="noopener noreferrer" @click="close">
              <SocialIcon :name="item.id" />
              <span class="contact-modal__name">{{ item.label }}</span>
              <span class="contact-modal__arrow" aria-hidden="true">→</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  </Teleport>
</template>

<style scoped lang="scss">
.contact-modal {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-5);
  background: rgba(12, 13, 15, 0.55);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  animation: fade-in var(--dur) var(--ease) backwards;
}

.contact-modal__dialog {
  position: relative;
  width: 100%;
  max-width: 400px;
  padding: clamp(28px, 6vw, 40px);
  background: linear-gradient(160deg, #2a2b2f 0%, #202125 100%);
  border: 1px solid var(--color-line-strong);
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
  animation: rise-in var(--dur-slow) var(--ease) backwards;
}

.contact-modal__close {
  position: absolute;
  top: var(--space-2);
  right: var(--space-2);
  width: 44px;
  height: 44px;
  background: transparent;
  border: 0;
  border-radius: var(--radius);
  color: var(--color-text-2);
  font-size: 1.75rem;
  line-height: 1;
  transition: color var(--dur-fast) var(--ease), background-color var(--dur-fast) var(--ease);

  &:hover {
    color: var(--color-text);
    background: rgba(232, 230, 225, 0.06);
  }
}

h2 {
  padding-right: var(--space-6);
  font-family: var(--font-display);
  font-size: 1.375rem;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.contact-modal__lead {
  margin-top: var(--space-2);
  color: var(--color-text-2);
  font-size: 0.9375rem;
}

.contact-modal__list {
  display: grid;
  margin-top: var(--space-5);
  border-top: 1px solid var(--color-line-strong);

  a {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    min-height: 60px;
    border-bottom: 1px solid var(--color-line-strong);
    color: var(--color-text);
    transition: color var(--dur-fast) var(--ease), padding-left var(--dur-fast) var(--ease);

    &:hover {
      color: var(--color-accent);
      padding-left: var(--space-2);
    }
  }
}

.contact-modal__name {
  flex: 1;
  font-size: 1rem;
  font-weight: 600;
}

.contact-modal__arrow {
  color: var(--color-text-muted);
  transition: transform var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease);
}

.contact-modal__list a:hover .contact-modal__arrow {
  color: var(--color-accent);
  transform: translateX(3px);
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes rise-in {
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to { opacity: 1; transform: none; }
}

@media (max-width: 479px) {
  .contact-modal {
    align-items: flex-end;
    padding: 0;
  }

  .contact-modal__dialog {
    max-width: none;
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    border-bottom: 0;
    padding-bottom: calc(var(--space-6) + env(safe-area-inset-bottom));
  }
}
</style>
