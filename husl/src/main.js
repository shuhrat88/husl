import { createApp } from 'vue'
import './style.scss'
import App from './App.vue'
import { vReveal } from './composables/useReveal'

createApp(App).directive('reveal', vReveal).mount('#app')
