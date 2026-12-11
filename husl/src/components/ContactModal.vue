<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { cityNameRu, useI18n } from '../composables/useI18n';
import { submitLead } from '../services/lead';

const isOpen = ref(false);
const status = ref('idle'); // idle | sending | error | sent
const form = ref({ name: '', phone: '', country: '', city: '', customCity: '', comment: '' });
const errors = ref({});
const dialog = ref(null);
const closeButton = ref(null);
const { t, locale } = useI18n();

// Keys are the country names in Russian (internal ids); labels come from i18n.
// City values are i18n ids from `cities.*`; 'other' maps to modal.otherCity.
const citiesByCountry = {
  'Армения': ['yerevan', 'gyumri', 'vanadzor', 'other'],
  'Азербайджан': ['baku', 'ganja', 'sumgait', 'other'],
  'Беларусь': ['minsk', 'gomel', 'brest', 'other'],
  'Казахстан': ['almaty', 'astana', 'shymkent', 'karaganda', 'other'],
  'Кыргызстан': ['bishkek', 'osh', 'jalalabad', 'other'],
  'Молдова': ['chisinau', 'balti', 'cahul', 'other'],
  'Россия': ['moscow', 'spb', 'kazan', 'yekaterinburg', 'novosibirsk', 'other'],
  'Таджикистан': ['dushanbe', 'khujand', 'bokhtar', 'other'],
  'Узбекистан': ['tashkent', 'samarkand', 'namangan', 'andijan', 'other'],
};

const countries = Object.keys(citiesByCountry);
const cities = computed(() => citiesByCountry[form.value.country] || []);
const countryLabel = (country) => t('geography.countries')[countries.indexOf(country)] || country;
const cityLabel = (city) => (city === 'other' ? t('modal.otherCity') : t(`cities.${city}`));
const isSending = computed(() => status.value === 'sending');

// --- Validation -------------------------------------------------------------
// Each rule returns an i18n key under `modal.` when the field is invalid, or '' when it is fine.
const rules = {
  name: (value) => (value.trim() ? '' : 'required'),
  phone: (value) => {
    if (!value.trim()) return 'required';
    const digits = value.replace(/\D/g, '');
    return /^[+\d\s()\-.]+$/.test(value) && digits.length >= 7 && digits.length <= 15 ? '' : 'phoneInvalid';
  },
  country: (value) => (value ? '' : 'required'),
  city: (value) => (value ? '' : 'required'),
  customCity: (value) => (form.value.city !== 'other' || value.trim() ? '' : 'required'),
};

const validateField = (field) => {
  const code = rules[field](form.value[field]);
  if (code) errors.value = { ...errors.value, [field]: code };
  else {
    const { [field]: removed, ...rest } = errors.value;
    errors.value = rest;
  }
  return !code;
};

const validateAll = () => Object.keys(rules).map(validateField).every(Boolean);
const errorText = (field) => (errors.value[field] ? t(`modal.${errors.value[field]}`) : '');

// --- Open / close -----------------------------------------------------------
let lastTrigger = null;

const open = (trigger) => {
  lastTrigger = trigger || null;
  isOpen.value = true;
  status.value = 'idle';
  errors.value = {};
};

const close = () => {
  isOpen.value = false;
};

watch(isOpen, async (value) => {
  document.body.style.overflow = value ? 'hidden' : '';
  if (value) {
    await nextTick();
    dialog.value?.querySelector('input')?.focus();
  } else if (lastTrigger?.closest('.mobile-menu')) {
    // The menu closes when the form opens, so its buttons can no longer take focus.
    document.querySelector('.menu-toggle')?.focus();
  } else {
    lastTrigger?.focus?.();
  }
});

watch(status, async (value) => {
  if (value !== 'sent') return;
  await nextTick();
  closeButton.value?.focus();
});

const changeCountry = () => {
  form.value.city = '';
  form.value.customCity = '';
  delete errors.value.city;
  delete errors.value.customCity;
};

const submit = async () => {
  if (isSending.value) return;
  if (!validateAll()) {
    await nextTick();
    dialog.value?.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  status.value = 'sending';
  const { name, phone, country, city, customCity, comment } = form.value;
  try {
    await submitLead({
      name,
      phone,
      country,
      city: city === 'other' ? customCity : cityNameRu(city),
      comment,
      locale: locale.value,
    });
    status.value = 'sent';
  } catch {
    status.value = 'error';
  }
};

const handleClick = (event) => {
  const trigger = event.target.closest('[data-contact-trigger]');
  if (trigger) open(trigger);
};

const focusableSelector = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]';

const handleKeydown = (event) => {
  if (!isOpen.value) return;
  if (event.key === 'Escape') close();
  if (event.key !== 'Tab' || !dialog.value) return;

  // Keep keyboard focus inside the dialog.
  const items = [...dialog.value.querySelectorAll(focusableSelector)];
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
});
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="contact-modal" role="presentation" @click.self="close">
      <section ref="dialog" class="contact-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
        <button class="contact-modal__close" type="button" :aria-label="t('modal.close')" @click="close">
          <span aria-hidden="true">×</span>
        </button>

        <template v-if="status !== 'sent'">
          <p class="contact-modal__eyebrow">{{ t('modal.eyebrow') }}</p>
          <h2 id="contact-modal-title">{{ t('modal.title') }}</h2>
          <p class="contact-modal__lead">{{ t('modal.description') }}</p>

          <form novalidate @submit.prevent="submit">
            <div class="field" :class="{ 'has-error': errors.name }">
              <label for="lead-name">{{ t('modal.name') }}</label>
              <input id="lead-name" v-model.trim="form.name" type="text" autocomplete="name" required :aria-invalid="Boolean(errors.name)" :aria-describedby="errors.name ? 'lead-name-error' : null" @blur="validateField('name')">
              <p v-if="errors.name" id="lead-name-error" class="field__error">{{ errorText('name') }}</p>
            </div>

            <div class="field" :class="{ 'has-error': errors.phone }">
              <label for="lead-phone">{{ t('modal.phone') }}</label>
              <input id="lead-phone" v-model.trim="form.phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+7 700 000 00 00" required :aria-invalid="Boolean(errors.phone)" :aria-describedby="errors.phone ? 'lead-phone-error' : null" @blur="validateField('phone')">
              <p v-if="errors.phone" id="lead-phone-error" class="field__error">{{ errorText('phone') }}</p>
            </div>

            <div class="field" :class="{ 'has-error': errors.country }">
              <label for="lead-country">{{ t('modal.country') }}</label>
              <select id="lead-country" v-model="form.country" required :aria-invalid="Boolean(errors.country)" :aria-describedby="errors.country ? 'lead-country-error' : null" @change="changeCountry(); validateField('country')">
                <option value="" disabled>{{ t('modal.selectCountry') }}</option>
                <option v-for="country in countries" :key="country" :value="country">{{ countryLabel(country) }}</option>
              </select>
              <p v-if="errors.country" id="lead-country-error" class="field__error">{{ errorText('country') }}</p>
            </div>

            <div class="field" :class="{ 'has-error': errors.city }">
              <label for="lead-city">{{ t('modal.city') }}</label>
              <select id="lead-city" v-model="form.city" :disabled="!form.country" required :aria-invalid="Boolean(errors.city)" :aria-describedby="errors.city ? 'lead-city-error' : null" @change="validateField('city')">
                <option value="" disabled>{{ t('modal.selectCity') }}</option>
                <option v-for="city in cities" :key="city" :value="city">{{ cityLabel(city) }}</option>
              </select>
              <p v-if="errors.city" id="lead-city-error" class="field__error">{{ errorText('city') }}</p>
            </div>

            <div v-if="form.city === 'other'" class="field" :class="{ 'has-error': errors.customCity }">
              <label for="lead-custom-city">{{ t('modal.customCity') }}</label>
              <input id="lead-custom-city" v-model.trim="form.customCity" type="text" autocomplete="address-level2" required :aria-invalid="Boolean(errors.customCity)" :aria-describedby="errors.customCity ? 'lead-custom-city-error' : null" @blur="validateField('customCity')">
              <p v-if="errors.customCity" id="lead-custom-city-error" class="field__error">{{ errorText('customCity') }}</p>
            </div>

            <div class="field">
              <label for="lead-comment">{{ t('modal.comment') }} <small>{{ t('modal.optional') }}</small></label>
              <textarea id="lead-comment" v-model.trim="form.comment" rows="3" :placeholder="t('modal.commentPlaceholder')"></textarea>
            </div>

            <p v-if="status === 'error'" class="form-error" role="alert">{{ t('modal.error') }}</p>

            <button class="btn btn--primary contact-modal__submit" :class="{ 'is-loading': isSending }" type="submit" :disabled="isSending" :aria-busy="isSending">
              {{ isSending ? t('modal.sending') : t('modal.submit') }}
              <span v-if="!isSending" aria-hidden="true">→</span>
            </button>
          </form>
        </template>

        <div v-else class="contact-modal__success" role="status">
          <p class="contact-modal__eyebrow">{{ t('modal.successEyebrow') }}</p>
          <h2 id="contact-modal-title">{{ t('modal.thanks', { name: form.name }) }}</h2>
          <p class="contact-modal__lead">{{ t('modal.successText') }}</p>
          <button ref="closeButton" class="btn btn--secondary" type="button" @click="close">{{ t('modal.close') }}</button>
        </div>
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
  background: var(--color-overlay);
  animation: fade-in var(--dur) var(--ease) both;
}

.contact-modal__dialog {
  position: relative;
  width: 100%;
  max-width: 540px;
  max-height: calc(100dvh - 48px);
  overflow-y: auto;
  padding: clamp(28px, 5vw, 48px);
  background: var(--color-bg-alt);
  border: var(--border);
  border-radius: var(--radius-lg);
  animation: rise-in var(--dur) var(--ease) both;
}

.contact-modal__close {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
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
    background: var(--color-surface);
  }
}

.contact-modal__eyebrow {
  margin-bottom: var(--space-3);
  color: var(--color-accent);
  font-size: var(--fs-small);
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

h2 {
  padding-right: var(--space-6);
  font-size: clamp(1.75rem, 1.2rem + 2vw, 2.5rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.contact-modal__lead {
  margin-top: var(--space-3);
  color: var(--color-text-2);
  font-size: 1rem;
  line-height: 1.55;
}

form {
  display: grid;
  gap: var(--space-4);
  margin-top: var(--space-6);
}

.field {
  display: grid;
  gap: var(--space-2);

  label {
    color: var(--color-text-2);
    font-size: var(--fs-small);
    font-weight: 600;
  }

  label small {
    margin-left: var(--space-1);
    color: var(--color-text-muted);
    font-size: 0.75rem;
    font-weight: 400;
  }
}

input,
select,
textarea {
  width: 100%;
  min-height: 48px;
  padding: 0 14px;
  background: var(--color-bg);
  border: 1px solid var(--color-line-strong);
  border-radius: var(--radius);
  color: var(--color-text);
  font-size: 1rem;
  transition: border-color var(--dur-fast) var(--ease), background-color var(--dur-fast) var(--ease);

  &::placeholder { color: var(--color-text-muted); }
  &:hover:not(:disabled) { border-color: var(--color-text-muted); }

  &:focus-visible {
    border-color: var(--color-accent);
    outline: 1px solid var(--color-accent);
    outline-offset: 0;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &[aria-invalid="true"] { border-color: var(--color-error); }
}

textarea {
  min-height: 92px;
  padding-block: 12px;
  resize: vertical;
}

select {
  appearance: none;
  padding-right: 40px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none' stroke='%23d4c9b6' stroke-width='1.5'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E");
  background-position: right 16px center;
  background-repeat: no-repeat;
}

.field__error,
.form-error {
  color: var(--color-error);
  font-size: var(--fs-small);
  line-height: 1.4;
}

.form-error {
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-error);
  border-radius: var(--radius);
}

.contact-modal__submit {
  width: 100%;
  margin-top: var(--space-2);
}

.contact-modal__success {
  padding-top: var(--space-4);

  .btn { margin-top: var(--space-6); }
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes rise-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@media (max-width: 599px) {
  .contact-modal {
    align-items: flex-end;
    padding: 0;
  }

  .contact-modal__dialog {
    max-height: 94dvh;
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    border-bottom: 0;
  }
}
</style>
