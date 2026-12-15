import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Pré-configuré pour le dépôt GitHub : hammoudildm-crypto/LDM-REACTIFS
// → site servi sous https://hammoudildm-crypto.github.io/LDM-REACTIFS/
// ⚠️ Si tu crées le dépôt sous un AUTRE nom, change UNIQUEMENT cette ligne.
export default defineConfig({
  plugins: [vue()],
  base: '/LDM-REACTIFS/',
})
