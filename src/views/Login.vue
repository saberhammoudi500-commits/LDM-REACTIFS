<script setup>
import { ref } from 'vue'
import { supabase } from '../supabase'

const email = ref('')
const password = ref('')
const erreur = ref('')
const occupe = ref(false)

async function seConnecter() {
  erreur.value = ''
  if (!email.value.trim() || !password.value) { erreur.value = 'E-mail et mot de passe requis.'; return }
  occupe.value = true
  const res = await supabase.auth.signInWithPassword({ email: email.value.trim(), password: password.value })
  occupe.value = false
  if (res.error) {
    erreur.value = res.error.message === 'Invalid login credentials'
      ? 'E-mail ou mot de passe incorrect.'
      : res.error.message
    return
  }
  // App.vue capte la session via onAuthStateChange
}
</script>

<template>
  <div class="lg-wrap">
    <div class="lg-card">
      <svg class="lg-logo" viewBox="0 0 512 512" aria-hidden="true">
        <defs>
          <linearGradient id="lgBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#10b981" />
            <stop offset="1" stop-color="#047857" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="512" height="512" rx="116" fill="url(#lgBg)" />
        <path d="M206 322 L184 372 Q174 396 200 396 H312 Q338 396 328 372 L306 322 Z" fill="#fff" opacity="0.95" />
        <g fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round" stroke-linejoin="round">
          <line x1="200" y1="150" x2="312" y2="150" />
          <path d="M230 160 V236 L164 372 Q152 404 188 404 H324 Q360 404 348 372 L282 236 V160" />
        </g>
        <circle cx="242" cy="298" r="11" fill="#fff" />
        <circle cx="280" cy="324" r="7" fill="#fff" opacity="0.9" />
      </svg>
      <h1>Réactifs — Contrôle qualité</h1>
      <p class="lg-sub">Connecte-toi pour accéder à l'inventaire.</p>

      <label>E-mail
        <input v-model="email" type="email" autocomplete="username" placeholder="ton@email.com" @keyup.enter="seConnecter" />
      </label>
      <label>Mot de passe
        <input v-model="password" type="password" autocomplete="current-password" placeholder="••••••••" @keyup.enter="seConnecter" />
      </label>

      <p v-if="erreur" class="lg-err">{{ erreur }}</p>

      <button class="lg-btn" :disabled="occupe" @click="seConnecter">{{ occupe ? 'Connexion…' : 'Se connecter' }}</button>
      <p class="lg-note">Mêmes identifiants que ProdTrack.</p>
    </div>
  </div>
</template>

<style scoped>
.lg-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; background: #eef3f0; }
.lg-card { background: #fff; border: 1px solid #e3e9e6; border-radius: 18px; padding: 32px 28px; width: 380px; max-width: 100%; box-shadow: 0 16px 44px rgba(5, 150, 105, .12); text-align: center; }
.lg-logo { width: 60px; height: 60px; border-radius: 15px; box-shadow: 0 4px 12px rgba(5, 150, 105, .28); }
.lg-card h1 { font-size: 18px; font-weight: 850; letter-spacing: -.02em; margin: 14px 0 4px; color: #0f172a; }
.lg-sub { font-size: 12.5px; color: #64748b; font-weight: 600; margin: 0 0 20px; }
.lg-card label { display: flex; flex-direction: column; gap: 5px; text-align: left; font-size: 11.5px; font-weight: 700; color: #475569; margin-bottom: 12px; }
.lg-card input { font-size: 14px; padding: 10px 12px; border: 1px solid #d7ded9; border-radius: 10px; color: #0f172a; }
.lg-card input:focus { outline: 2px solid #059669; outline-offset: 0; border-color: #059669; }
.lg-err { background: #fde3e3; color: #991b1b; font-size: 12.5px; font-weight: 650; padding: 8px 11px; border-radius: 9px; margin: 2px 0 12px; text-align: left; }
.lg-btn { width: 100%; font-size: 14px; font-weight: 750; border: none; border-radius: 11px; padding: 12px; cursor: pointer; background: linear-gradient(135deg, #10b981, #047857); color: #fff; }
.lg-btn:disabled { opacity: .6; cursor: default; }
.lg-note { font-size: 11px; color: #94a3b8; font-weight: 600; margin: 14px 0 0; }
</style>
