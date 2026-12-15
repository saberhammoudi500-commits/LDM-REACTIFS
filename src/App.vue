<script setup>
import { ref, provide, onMounted, watch } from 'vue'
import { supabase } from './supabase'
import ReactifsCQ from './views/ReactifsCQ.vue'
import Login from './views/Login.vue'

const session = ref(null)
const pret = ref(false)

// Utilisateur connecté → édition autorisée (ReactifsCQ lit inject('peutEditer')).
provide('peutEditer', ref(true))

// ---- Thème clair / sombre + zoom (mémorisés sur l'appareil) ----
const theme = ref(localStorage.getItem('ldm-theme') || 'light')
const ZOOMS = [0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3]
const zoom = ref(parseFloat(localStorage.getItem('ldm-zoom')) || 1)
provide('theme', theme)
watch(theme, v => { localStorage.setItem('ldm-theme', v); document.documentElement.setAttribute('data-theme', v) }, { immediate: true })
watch(zoom, v => localStorage.setItem('ldm-zoom', String(v)))
function toggleTheme() { theme.value = theme.value === 'dark' ? 'light' : 'dark' }
function zoomMinus() { const i = ZOOMS.indexOf(zoom.value); zoom.value = i > 0 ? ZOOMS[i - 1] : ZOOMS[0] }
function zoomPlus() { const i = ZOOMS.indexOf(zoom.value); zoom.value = (i >= 0 && i < ZOOMS.length - 1) ? ZOOMS[i + 1] : ZOOMS[ZOOMS.length - 1] }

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
        <div class="rx-ctrl">
          <button class="rx-theme" @click="toggleTheme" :title="theme === 'dark' ? 'Passer en clair' : 'Passer en sombre'">
            <span v-if="theme === 'dark'">☀️ Clair</span><span v-else>🌙 Sombre</span>
          </button>
          <div class="rx-zoom">
            <button @click="zoomMinus" title="Réduire l'affichage">A−</button>
            <span class="z">{{ Math.round(zoom * 100) }} %</span>
            <button @click="zoomPlus" title="Agrandir l'affichage">A+</button>
          </div>
        </div>
        <span class="rx-sp"></span>
        <span class="rx-user" :title="session.user && session.user.email">{{ session.user && session.user.email }}</span>
        <button class="rx-logout" @click="seDeconnecter">Déconnexion</button>
      </div>
      <div class="rx-zoomwrap" :style="{ zoom }">
        <ReactifsCQ />
      </div>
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
.rx-bar { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
.rx-sp { flex: 1; }
.rx-ctrl { display: flex; align-items: center; gap: 10px; }
.rx-theme { font-size: 12.5px; font-weight: 750; color: #475569; background: #fff; border: 1px solid #dfe7e3; border-radius: 999px; padding: 6px 13px; cursor: pointer; }
.rx-theme:hover { border-color: #bfe6d4; }
.rx-zoom { display: flex; align-items: center; background: #fff; border: 1px solid #dfe7e3; border-radius: 10px; overflow: hidden; }
.rx-zoom button { border: 0; background: none; padding: 6px 11px; font-size: 13px; font-weight: 800; color: #475569; cursor: pointer; }
.rx-zoom button:hover { background: #f1f5f3; }
.rx-zoom .z { padding: 6px 10px; font-size: 12px; font-weight: 800; color: #0f3d2e; border-left: 1px solid #dfe7e3; border-right: 1px solid #dfe7e3; min-width: 54px; text-align: center; font-variant-numeric: tabular-nums; }
.rx-user { font-size: 12px; color: #64748b; font-weight: 600; max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rx-logout { font-size: 12px; font-weight: 700; color: #047857; background: #fff; border: 1px solid #bfe6d4; border-radius: 9px; padding: 6px 12px; cursor: pointer; }
.rx-logout:hover { background: #d6f3e7; }
@media (max-width: 640px) { .rx-main { padding: 12px 14px 40px; } .rx-user { display: none; } }

/* ============ THÈME SOMBRE ============ */
html[data-theme="dark"] body,
html[data-theme="dark"] .rx-shell { background: #0e1613; color: #e4ede8; }
html[data-theme="dark"] .rx-boot { color: #9fb3aa; }
html[data-theme="dark"] .rx-theme { background: #16231f; color: #cfe0d8; border-color: #26382f; }
html[data-theme="dark"] .rx-zoom { background: #16231f; border-color: #26382f; }
html[data-theme="dark"] .rx-zoom button { color: #cfe0d8; }
html[data-theme="dark"] .rx-zoom button:hover { background: #1c2b25; }
html[data-theme="dark"] .rx-zoom .z { color: #6ee7b7; border-color: #26382f; }
html[data-theme="dark"] .rx-user { color: #9fb3aa; }
html[data-theme="dark"] .rx-logout { background: #16231f; color: #6ee7b7; border-color: #26382f; }

/* tokens de la vue Réactifs re-mappés */
html[data-theme="dark"] .rc,
html[data-theme="dark"] .de-page { color: #e4ede8; }
html[data-theme="dark"] .rc {
  --muted: #9fb3aa; --faint: #7f968c; --line: #26382f; --line2: #1c2b25;
  --grn-ink: #6ee7b7; --grn-soft: #0c3a2b;
}
/* surfaces (fonds blancs → sombre) */
html[data-theme="dark"] .rc .card,
html[data-theme="dark"] .rc-kpi,
html[data-theme="dark"] .bud-kpi,
html[data-theme="dark"] .bud-chart,
html[data-theme="dark"] .bud-top,
html[data-theme="dark"] .rc-detail,
html[data-theme="dark"] .rc-modal-in,
html[data-theme="dark"] .rc-mvbtn,
html[data-theme="dark"] .rc-mvstock,
html[data-theme="dark"] .rc-btn.ghost,
html[data-theme="dark"] .bud-ebtn { background: #16231f !important; border-color: #26382f !important; }
/* titres / valeurs foncés → clairs */
html[data-theme="dark"] .rc-ch h2,
html[data-theme="dark"] .rc-val,
html[data-theme="dark"] .bud-val,
html[data-theme="dark"] .bud-ct,
html[data-theme="dark"] .rc-dstock-box .v,
html[data-theme="dark"] .rc-dstock-box .v2,
html[data-theme="dark"] .nm,
html[data-theme="dark"] .sol-nm,
html[data-theme="dark"] .bud-trow .tn,
html[data-theme="dark"] .bud-trow .tv,
html[data-theme="dark"] .rc-modal-h h3,
html[data-theme="dark"] .rc-tbl td { color: #e8f1ec !important; }
/* champs de saisie */
html[data-theme="dark"] .rc input,
html[data-theme="dark"] .rc select,
html[data-theme="dark"] .rc textarea,
html[data-theme="dark"] .rc-search,
html[data-theme="dark"] .bud-input { background: #0e1613 !important; color: #e4ede8 !important; border-color: #2f473d !important; }
/* chips, onglets, en-têtes de table, jauges */
html[data-theme="dark"] .rc-chip { background: #1c2b25; color: #9fb3aa; }
html[data-theme="dark"] .rc-tabs { border-color: #26382f; }
html[data-theme="dark"] .rc-tab .tb { background: #1c2b25; color: #9fb3aa; }
html[data-theme="dark"] .rc-tbl th { background: #13201b !important; color: #9fb3aa !important; border-color: #26382f !important; }
html[data-theme="dark"] .rc-tbl td { border-color: #1c2b25 !important; }
html[data-theme="dark"] .bud-hero { background: linear-gradient(180deg, #13201b, #16231f) !important; border-color: #26382f !important; }
html[data-theme="dark"] .g-bar,
html[data-theme="dark"] .bud-trow .tbarw,
html[data-theme="dark"] .rc-cons-bar,
html[data-theme="dark"] .rc-stock .bar { background: #0e1613 !important; }
html[data-theme="dark"] .rc-sec,
html[data-theme="dark"] .rc-bud { background: #16231f !important; }
/* lignes d'inventaire + alertes : teintes adaptées au sombre */
html[data-theme="dark"] .rc-row:hover { background: #1a2a24 !important; }
html[data-theme="dark"] .rc-row.exp { background: #2a1616 !important; }
html[data-theme="dark"] .rc-row.low { background: #2a2411 !important; }
html[data-theme="dark"] .rc-al.r { background: #2a1616; color: #fca5a5; }
html[data-theme="dark"] .rc-al.a { background: #2a2411; color: #fcd34d; }
html[data-theme="dark"] .rc-al.t { background: #0c2f2a; color: #5eead4; }
html[data-theme="dark"] .rc-al.b { background: #10243f; color: #93c5fd; }
html[data-theme="dark"] .rc-import-drop { background: #0c2a1e !important; border-color: #2f6b50 !important; color: #9ee6c4 !important; }
html[data-theme="dark"] .rc-import-tbl th,
html[data-theme="dark"] .rc-import-more { background: #13201b !important; }
html[data-theme="dark"] .rc-per { background: #1c2b25; color: #9fb3aa; }
html[data-theme="dark"] .rc-mvform { background: #13201b !important; border-color: #26382f !important; }
html[data-theme="dark"] .rc-dh { color: #cfe0d8 !important; }
html[data-theme="dark"] .rc-empty { background: #16231f; border-color: #26382f; color: #9fb3aa; }
html[data-theme="dark"] .rc-empty h3 { color: #e8f1ec; }
</style>
