<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useQuasar } from 'quasar'
import { setLocale } from '../boot/i18n.js'
import { localeOptions } from '../i18n/index.js'

const { t, locale } = useI18n()
const $q = useQuasar()
const date = ref(null)

const current = computed({
  get: () => locale.value,
  set: (val) => setLocale(val),
})

const today = computed(() =>
  new Intl.DateTimeFormat(locale.value, { dateStyle: 'long' }).format(new Date()),
)

const price = computed(() =>
  new Intl.NumberFormat(locale.value, {
    style: 'currency',
    currency: 'BRL',
  }).format(1234.5),
)

function openDialog() {
  $q.dialog({ message: t('confirm'), cancel: true })
}
</script>

<template>
  <q-page class="q-py-xl">
    <div class="page-wrap" style="max-width: 920px">
      <header class="q-mb-lg">
        <h1 class="doc-h1" style="font-size: 2rem">{{ t('title') }}</h1>
        <p class="doc-lead" style="font-size: 1rem">{{ t('playground.subtitle') }}</p>
      </header>

      <q-select
        v-model="current"
        :options="localeOptions"
        :label="t('language')"
        emit-value
        map-options
        outlined
        dense
        bg-color="white"
        class="q-mb-lg"
        style="max-width: 280px"
      >
        <template #prepend>
          <q-icon name="language" />
        </template>
      </q-select>

      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-6">
          <section class="surface demo-card">
            <div class="demo-card__title">{{ t('playground.interpolation') }}</div>
            <div class="demo-card__value">{{ t('hello', { name: 'Maria' }) }}</div>
          </section>
        </div>

        <div class="col-12 col-md-6">
          <section class="surface demo-card">
            <div class="demo-card__title">{{ t('playground.plural') }}</div>
            <div class="demo-card__value">{{ t('apples', 1) }} / {{ t('apples', 5) }}</div>
          </section>
        </div>

        <div class="col-12 col-md-6">
          <section class="surface demo-card">
            <div class="demo-card__title">{{ t('playground.formats') }}</div>
            <div class="demo-card__value">{{ t('today', { date: today }) }}</div>
            <div class="demo-card__value q-mt-xs">{{ t('price', { value: price }) }}</div>
          </section>
        </div>

        <div class="col-12 col-md-6">
          <section class="surface demo-card">
            <div class="demo-card__title">{{ t('playground.quasar') }}</div>
            <div class="text-body2 text-grey-8 q-mb-sm">{{ t('pickDate') }}</div>
            <q-date v-model="date" minimal flat bordered class="q-mb-md" />
            <div>
              <q-btn
                color="primary"
                unelevated
                icon="check_circle"
                :label="t('openDialog')"
                no-caps
                @click="openDialog"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
.demo-card {
  height: 100%;
  padding: 22px;

  &__title {
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--ink-soft);
    margin-bottom: 10px;
  }

  &__value {
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--ink);
  }
}
</style>
