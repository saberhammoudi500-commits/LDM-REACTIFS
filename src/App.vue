<script setup>
import { ref, provide, onMounted } from 'vue'
import { supabase } from './supabase'
import ReactifsCQ from './views/ReactifsCQ.vue'
import Login from './views/Login.vue'

const session = ref(null)
const pret = ref(false)

// Utilisateur connecté → édition autorisée (ReactifsCQ lit inject('peutEditer')).
provide('peutEditer', ref(true))

onMounted(async () => {
  const res = await supabase.auth.getSession()
  session.value = res.data.session
  pret.value = true
  supabase.auth.onAuthStateChange((_e, s) => { session.value = s })
})

async function seDeconnecter() {
  await supabase.auth.signOut()
  session.value = null
}
</script>

<template>
  <div class="rx-shell">
    <div v-if="!pret" class="rx-boot">Chargement…</div>
    <Login v-else-if="!session" />
    <main v-else class="rx-main">
      <div class="rx-bar">
        <span class="rx-user" :title="session.user && session.user.email">{{ session.user && session.user.email }}</span>
        <button class="rx-logout" @click="seDeconnecter">Déconnexion</button>
      </div>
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
.rx-boot { padding: 40px; color: #64748b; font-size: 14px; }
.rx-main { max-width: 1180px; margin: 0 auto; padding: 14px 20px 56px; }
.rx-bar { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-bottom: 6px; }
.rx-user { font-size: 12px; color: #64748b; font-weight: 600; max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rx-logout { font-size: 12px; font-weight: 700; color: #047857; background: #fff; border: 1px solid #bfe6d4; border-radius: 9px; padding: 6px 12px; cursor: pointer; }
.rx-logout:hover { background: #d6f3e7; }
@media (max-width: 640px) { .rx-main { padding: 12px 14px 40px; } }
</style>
