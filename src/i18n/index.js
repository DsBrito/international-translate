import ptBR from 'quasar/lang/pt-BR'
import es from 'quasar/lang/es'
import enUS from 'quasar/lang/en-US'
import fr from 'quasar/lang/fr'

export const defaultLocale = 'pt-BR'

export const localeOptions = [
  { value: 'pt-BR', label: 'Português' },
  { value: 'es', label: 'Español' },
  { value: 'en-US', label: 'English' },
  { value: 'fr', label: 'Français' },
]

// Language packs do Quasar (textos internos dos componentes)
export const quasarPacks = { 'pt-BR': ptBR, es, 'en-US': enUS, fr }

// Textos da aplicação
export default {
  'pt-BR': {
    title: 'Teste de idiomas',
    hello: 'Olá, {name}!',
    apples: '{count} maçã | {count} maçãs',
    today: 'Hoje é {date}',
    price: 'Preço: {value}',
    pickDate: 'Escolha uma data (calendário traduzido pelo Quasar)',
    openDialog: 'Abrir confirmação',
    confirm: 'Você confirma a ação?',
    language: 'Idioma',
    layout: {
      menu: 'Menu',
      appTitle: 'Internacionalização',
      navigation: 'Navegação',
      home: 'Documento de pesquisa',
      i18nTest: 'Teste de idiomas',
      resources: 'Recursos',
    },
    playground: {
      subtitle: 'Troque o idioma e veja cada recurso do i18n responder na hora.',
      interpolation: 'Interpolação',
      plural: 'Pluralização',
      formats: 'Datas e moedas',
      quasar: 'Componentes do Quasar',
    },
  },
  es: {
    title: 'Prueba de idiomas',
    hello: '¡Hola, {name}!',
    apples: '{count} manzana | {count} manzanas',
    today: 'Hoy es {date}',
    price: 'Precio: {value}',
    pickDate: 'Elige una fecha (calendario traducido por Quasar)',
    openDialog: 'Abrir confirmación',
    confirm: '¿Confirmas la acción?',
    language: 'Idioma',
    layout: {
      menu: 'Menú',
      appTitle: 'Internacionalización',
      navigation: 'Navegación',
      home: 'Documento de investigación',
      i18nTest: 'Prueba de idiomas',
      resources: 'Recursos',
    },
    playground: {
      subtitle: 'Cambia el idioma y mira cómo responde cada recurso de i18n al instante.',
      interpolation: 'Interpolación',
      plural: 'Pluralización',
      formats: 'Fechas y monedas',
      quasar: 'Componentes de Quasar',
    },
  },
  'en-US': {
    title: 'Language test',
    hello: 'Hello, {name}!',
    apples: '{count} apple | {count} apples',
    today: 'Today is {date}',
    price: 'Price: {value}',
    pickDate: 'Pick a date (calendar translated by Quasar)',
    openDialog: 'Open confirmation',
    confirm: 'Do you confirm this action?',
    language: 'Language',
    layout: {
      menu: 'Menu',
      appTitle: 'Internationalization',
      navigation: 'Navigation',
      home: 'Research document',
      i18nTest: 'Language test',
      resources: 'Resources',
    },
    playground: {
      subtitle: 'Switch the language and watch each i18n feature respond instantly.',
      interpolation: 'Interpolation',
      plural: 'Pluralization',
      formats: 'Dates and currency',
      quasar: 'Quasar components',
    },
  },
  fr: {
    title: 'Test des langues',
    hello: 'Bonjour, {name} !',
    apples: '{count} pomme | {count} pommes',
    today: "Aujourd'hui, nous sommes le {date}",
    price: 'Prix : {value}',
    pickDate: 'Choisissez une date (calendrier traduit par Quasar)',
    openDialog: 'Ouvrir la confirmation',
    confirm: "Confirmez-vous l'action ?",
    language: 'Langue',
    layout: {
      menu: 'Menu',
      appTitle: 'Internationalisation',
      navigation: 'Navigation',
      home: 'Document de recherche',
      i18nTest: 'Test des langues',
      resources: 'Ressources',
    },
    playground: {
      subtitle: 'Changez de langue et voyez chaque fonction i18n réagir instantanément.',
      interpolation: 'Interpolation',
      plural: 'Pluralisation',
      formats: 'Dates et devises',
      quasar: 'Composants Quasar',
    },
  },
}
