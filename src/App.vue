<script setup>
import { ref, provide } from 'vue'
import ReactifsCQ from './views/ReactifsCQ.vue'

// App autonome : édition toujours autorisée (ReactifsCQ lit inject('peutEditer')).
provide('peutEditer', ref(true))
</script>

<template>
  <div class="rx-shell">
    <main class="rx-main">
      <ReactifsCQ />
    </main>
  </div>
</template>

<style>
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background: #eef3f0;
  color: #1b2733;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
#app { min-height: 100vh; }
.rx-shell { min-height: 100vh; background: #eef3f0; }
.rx-main { max-width: 1180px; margin: 0 auto; padding: 22px 20px 56px; }
@media (max-width: 640px) { .rx-main { padding: 16px 14px 40px; } }
</style>
