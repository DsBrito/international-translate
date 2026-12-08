<template>
  <q-layout view="hHh lpR fFf">
    <!-- Topo: marca, abas de navegação (desktop), idioma e recursos -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar class="q-px-md">
        <q-btn flat no-caps to="/" :aria-label="t('layout.appTitle')" padding="xs sm">
          <q-avatar size="34px" rounded color="white" text-color="primary">
            <q-icon name="translate" size="20px" />
          </q-avatar>
          <span class="q-ml-sm text-subtitle1 text-weight-bold">
            {{ t('layout.appTitle') }}
          </span>
        </q-btn>

        <q-tabs
          v-if="$q.screen.gt.sm"
          stretch
          shrink
          inline-label
          no-caps
          indicator-color="accent"
          active-color="white"
          class="q-ml-lg"
        >
          <q-route-tab
            v-for="tab in tabs"
            :key="tab.to"
            :to="tab.to"
            exact
            :icon="tab.icon"
            :label="t(tab.label)"
          />
        </q-tabs>

        <q-space />

        <q-select
          v-model="currentLocale"
          :options="localeOptions"
          :aria-label="t('language')"
          emit-value
          map-options
          dense
          outlined
          dark
          options-dark
          behavior="menu"
        >
          <template #prepend>
            <q-icon name="language" size="18px" />
          </template>
        </q-select>

        <q-btn flat round dense icon="apps" class="q-ml-sm" :aria-label="t('layout.resources')">
          <q-tooltip>{{ t('layout.resources') }}</q-tooltip>
          <q-menu anchor="bottom right" self="top right" :offset="[0, 8]">
            <q-list padding>
              <q-item-label header class="text-weight-medium">
                {{ t('layout.resources') }}
              </q-item-label>
              <EssentialLink
                v-for="link in linksList"
                :key="link.label"
                v-close-popup
                v-bind="link"
              />
              <q-separator class="q-my-sm" />
              <q-item-label caption class="q-px-md q-pb-sm">
                Quasar v{{ $q.version }}
              </q-item-label>
            </q-list>
          </q-menu>
        </q-btn>
      </q-toolbar>
    </q-header>

    <!-- Mobile e tablet: barra de navegação inferior -->
    <q-footer v-if="$q.screen.lt.md" bordered class="bg-white text-grey-7">
      <q-tabs no-caps align="justify" indicator-color="accent" active-color="primary">
        <q-route-tab
          v-for="tab in tabs"
          :key="tab.to"
          :to="tab.to"
          exact
          :icon="tab.icon"
          :label="t(tab.label)"
        />
      </q-tabs>
    </q-footer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import EssentialLink from '../components/EssentialLink.vue'
import { setLocale } from '../boot/i18n.js'
import { localeOptions } from '../i18n/index.js'

const { t, locale } = useI18n()

const currentLocale = computed({
  get: () => locale.value,
  set: (val) => setLocale(val),
})

// Rótulos são chaves do i18n, traduzidas no template
const tabs = [{ to: '/i18n', icon: 'science', label: 'layout.i18nTest' }]

const linksList = [
  {
    label: 'Quasar Docs',
    caption: 'quasar.dev',
    icon: 'school',
    link: 'https://quasar.dev',
  },
  {
    label: 'Vue I18n Docs',
    caption: 'vue-i18n.intlify.dev',
    icon: 'translate',
    link: 'https://vue-i18n.intlify.dev',
  },
  {
    label: 'GitHub',
    caption: 'github.com/quasarframework',
    icon: 'code',
    link: 'https://github.com/quasarframework',
  },
]
</script>
