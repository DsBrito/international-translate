import { createI18n } from 'vue-i18n'
import { Quasar } from 'quasar'
import messages, { quasarPacks, defaultLocale } from '../i18n/index.js'

export const i18n = createI18n({
  legacy: false,
  locale: defaultLocale,
  fallbackLocale: 'en-US',
  messages,
})

// Troca o idioma da aplicação E o do Quasar, e guarda a escolha
export function setLocale(code) {
  if (!quasarPacks[code]) return
  i18n.global.locale.value = code
  Quasar.lang.set(quasarPacks[code])
  document.documentElement.lang = code
  try {
    localStorage.setItem('locale', code)
  } catch (e) {
    console.log(e)
  }
}

export default ({ app }) => {
  app.use(i18n)
  let saved = null
  try {
    saved = localStorage.getItem('locale')
  } catch (e) {
    console.log(e)
  }

  setLocale(saved && quasarPacks[saved] ? saved : defaultLocale)
}
