# Teste i18n (Quasar + vue-i18n) — pt-BR, es, en-US, fr

1. Dependência:  `npm i vue-i18n`
2. Copie `src/boot/i18n.js`, `src/i18n/index.js` e `src/pages/I18nTestPage.vue` para o projeto.
3. Em `quasar.config.(js|ts)`: `boot: ['i18n']`
4. Em `src/router/routes`: `{ path: '/i18n', component: () => import('pages/I18nTestPage.vue') }`
5. Abra `/i18n` e troque o idioma.

O que validar:
- Textos, interpolação ({name}) e plural mudam ao trocar o idioma.
- Data e preço mudam de formato (Intl).
- Calendário e botões do diálogo mudam sozinhos (language pack do Quasar).
- A escolha persiste ao recarregar (localStorage).
