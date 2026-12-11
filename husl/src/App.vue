<script setup>
import { useI18n } from './composables/useI18n';
import HuslHeader from './components/HuslHeader.vue';
import HomePage from './pages/HomePage.vue';
import HuslFooter from './components/HuslFooter.vue';
import ContactModal from './components/ContactModal.vue';

const { t } = useI18n();
</script>

<template>
  <a class="skip-link" href="#main">{{ t('nav.skip') }}</a>
  <HuslHeader />
  <HomePage />
  <HuslFooter />
  <ContactModal />
</template>
