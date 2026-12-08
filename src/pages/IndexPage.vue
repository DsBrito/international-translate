<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import {
  meta,
  toc,
  summary,
  recommendation,
  frontTools,
  frontSteps,
  frontAttention,
  backOptions,
  backCases,
  principle,
  languageDetection,
  phases,
  openQuestions,
  limitations,
  sources,
} from '../content/research.js'

const active = ref(toc[0].id)
const checked = ref([])
let observer = null

const needColor = { Sim: 'warning', Não: 'positive', Depende: 'info' }

function goTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible.length) active.value = visible[0].target.id
    },
    { rootMargin: '-80px 0px -65% 0px' },
  )
  toc.forEach(({ id }) => {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  })
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <q-page>
    <!-- Cabeçalho do documento -->
    <header class="hero">
      <div class="page-wrap">
        <div class="row q-gutter-xs q-mb-md">
          <q-chip
            v-for="tag in meta.tags"
            :key="tag"
            dense
            square
            color="white"
            text-color="primary"
            class="text-weight-medium"
          >
            {{ tag }}
          </q-chip>
        </div>
        <h1 class="doc-h1">{{ meta.title }}</h1>
        <p class="doc-lead hero__lead">{{ meta.lead }}</p>
      </div>
    </header>

    <div class="page-wrap layout-grid">
      <!-- Índice lateral -->
      <aside class="toc gt-sm">
        <nav aria-label="Índice">
          <div class="text-caption text-weight-medium q-mb-sm toc__title">Neste documento</div>
          <a
            v-for="s in toc"
            :key="s.id"
            :href="`#${s.id}`"
            class="toc__link"
            :class="{ 'toc__link--active': active === s.id }"
            @click.prevent="goTo(s.id)"
          >
            <q-icon :name="s.icon" size="18px" class="q-mr-sm" />
            {{ s.label }}
          </a>
        </nav>
      </aside>

      <main class="content">
        <!-- 1. Resumo -->
        <section id="resumo" class="doc-section" style="padding-top: 40px">
          <h2 class="doc-h2">Resumo executivo</h2>
          <p class="doc-text q-mb-lg">
            Três perguntas que definem o escopo do trabalho, e a recomendação preliminar.
          </p>

          <div class="row q-col-gutter-md">
            <div v-for="c in summary" :key="c.title" class="col-12 col-md-4">
              <article class="surface summary-card">
                <div class="row items-center no-wrap q-mb-sm">
                  <q-avatar size="38px" :color="c.color" text-color="white" rounded>
                    <q-icon :name="c.icon" size="22px" />
                  </q-avatar>
                  <div class="q-ml-md">
                    <div class="text-subtitle1 text-weight-bold">{{ c.title }}</div>
                    <div class="text-caption" :class="`text-${c.color}`">{{ c.status }}</div>
                  </div>
                </div>
                <p class="doc-text" style="font-size: 0.925rem">{{ c.text }}</p>
              </article>
            </div>
          </div>

          <div class="callout q-mt-lg">
            <div class="text-weight-bold q-mb-xs">Recomendação preliminar</div>
            <p class="doc-text" style="color: var(--ink)">{{ recommendation }}</p>
          </div>
        </section>

        <!-- 2. Front -->
        <section id="front" class="doc-section">
          <h2 class="doc-h2">Front-end: Quasar</h2>
          <p class="doc-text q-mb-lg">
            Existe caminho oficial e bem documentado. O custo está em migrar os textos já escritos.
          </p>

          <h3 class="doc-h3" style="margin-top: 0">O que já existe pronto</h3>
          <div class="table-scroll">
            <table class="doc-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>O que faz</th>
                  <th>Observação</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="r in frontTools" :key="r.item">
                  <td>{{ r.item }}</td>
                  <td>{{ r.what }}</td>
                  <td>{{ r.note }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 class="doc-h3">Como configurar</h3>
          <q-timeline color="primary" layout="dense" class="q-pl-xs">
            <q-timeline-entry
              v-for="(s, i) in frontSteps"
              :key="s.title"
              :subtitle="`Passo ${i + 1}`"
            >
              <template #title>
                <span class="text-subtitle1 text-weight-bold">{{ s.title }}</span>
              </template>
              <p class="doc-text">{{ s.text }}</p>
            </q-timeline-entry>
          </q-timeline>

          <h3 class="doc-h3">Pontos de atenção</h3>
          <div class="surface">
            <q-list separator>
              <q-expansion-item
                v-for="a in frontAttention"
                :key="a.title"
                :label="a.title"
                header-class="text-weight-medium"
                expand-separator
              >
                <div class="q-px-md q-pb-md q-pt-xs">
                  <p class="doc-text">{{ a.text }}</p>
                </div>
              </q-expansion-item>
            </q-list>
          </div>
        </section>

        <!-- 3. Back -->
        <section id="back" class="doc-section">
          <h2 class="doc-h2">Back-end: FastAPI</h2>
          <p class="doc-text q-mb-lg">
            O FastAPI não tem solução embutida, nem para respostas nem para erros de validação. O
            Pydantic gera as mensagens em inglês, no formato interno dele. Qualquer tradução no back
            vem de biblioteca de terceiros ou de solução própria.
          </p>

          <h3 class="doc-h3" style="margin-top: 0">Opções encontradas</h3>
          <div class="table-scroll">
            <table class="doc-table">
              <thead>
                <tr>
                  <th>Opção</th>
                  <th>Abordagem</th>
                  <th>Quando faz sentido</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="o in backOptions" :key="o.name">
                  <td>{{ o.name }}</td>
                  <td>{{ o.how }}</td>
                  <td>{{ o.when }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout--info q-mt-lg">
            <div class="text-weight-bold q-mb-xs">Ainda não verificado</div>
            <p class="doc-text" style="color: var(--ink)">
              Maturidade, manutenção e compatibilidade de cada biblioteca com a nossa versão de
              FastAPI e Pydantic precisam ser conferidas antes de escolher.
            </p>
          </div>

          <h3 class="doc-h3">Como o back sabe o idioma</h3>
          <p class="doc-text">{{ languageDetection }}</p>
        </section>

        <!-- 4. Casos -->
        <section id="casos" class="doc-section">
          <h2 class="doc-h2">O que muda no back, caso a caso</h2>
          <p class="doc-text q-mb-lg">{{ principle }}</p>

          <div class="table-scroll">
            <table class="doc-table">
              <thead>
                <tr>
                  <th>Situação</th>
                  <th>Mexe no back?</th>
                  <th>O que fazer</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="c in backCases" :key="c.case">
                  <td>{{ c.case }}</td>
                  <td>
                    <q-badge :color="needColor[c.need]" :label="c.need" class="q-px-sm q-py-xs" />
                  </td>
                  <td>{{ c.action }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- 5. Proposta -->
        <section id="proposta" class="doc-section">
          <h2 class="doc-h2">Proposta de abordagem</h2>
          <p class="doc-text q-mb-lg">Um caminho em fases, para discutirmos.</p>

          <q-timeline color="primary" class="q-pl-xs">
            <q-timeline-entry
              v-for="p in phases"
              :key="p.title"
              :icon="p.icon"
              :color="p.color"
              :subtitle="p.duration"
            >
              <template #title>
                <span class="text-subtitle1 text-weight-bold">{{ p.title }}</span>
              </template>
              <ul class="phase-list">
                <li v-for="it in p.items" :key="it">{{ it }}</li>
              </ul>
            </q-timeline-entry>
          </q-timeline>
        </section>

        <!-- 6. Decisões -->
        <section id="decisoes" class="doc-section">
          <h2 class="doc-h2">Decisões em aberto</h2>
          <p class="doc-text q-mb-lg">
            Marque conforme forem sendo resolvidas ({{ checked.length }} de
            {{ openQuestions.length }}).
          </p>

          <q-linear-progress
            :value="checked.length / openQuestions.length"
            color="accent"
            track-color="grey-3"
            rounded
            size="6px"
            class="q-mb-md"
            style="max-width: 820px"
          />

          <div class="surface" style="max-width: 820px">
            <q-list separator>
              <q-item v-for="(q, i) in openQuestions" :key="q" tag="label" v-ripple>
                <q-item-section side top>
                  <q-checkbox v-model="checked" :val="i" color="primary" />
                </q-item-section>
                <q-item-section>
                  <q-item-label :class="{ 'text-strike text-grey-6': checked.includes(i) }">
                    {{ q }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </div>
        </section>

        <!-- 7. Limitações e fontes -->
        <section id="limites" class="doc-section" style="padding-bottom: 72px">
          <h2 class="doc-h2">Limitações e fontes</h2>

          <h3 class="doc-h3">Limitações desta pesquisa</h3>
          <ul class="phase-list">
            <li v-for="l in limitations" :key="l">{{ l }}</li>
          </ul>

          <h3 class="doc-h3">Fontes</h3>
          <div class="row q-col-gutter-sm">
            <div v-for="s in sources" :key="s.url" class="col-12 col-sm-6">
              <a :href="s.url" target="_blank" rel="noopener" class="surface source-link">
                <q-icon name="open_in_new" size="18px" color="primary" class="q-mr-sm" />
                {{ s.label }}
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
.hero {
  background: linear-gradient(180deg, var(--brand) 0%, #173b48 100%);
  color: #fff;
  padding: 56px 0 64px;

  &__lead {
    color: rgba(255, 255, 255, 0.82);
  }
}

.layout-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;

  @media (min-width: 1024px) {
    grid-template-columns: 220px minmax(0, 1fr);
  }
}

.toc {
  position: sticky;
  top: 72px;
  align-self: start;
  padding-top: 40px;

  &__title {
    color: var(--ink-soft);
  }

  &__link {
    display: flex;
    align-items: center;
    padding: 8px 12px;
    margin-left: -12px;
    border-left: 3px solid transparent;
    color: var(--ink-soft);
    font-size: 0.9rem;
    text-decoration: none;
    transition:
      color 0.15s,
      border-color 0.15s,
      background 0.15s;

    &:hover {
      color: var(--ink);
      background: rgba(31, 78, 95, 0.05);
    }

    &--active {
      color: var(--brand);
      font-weight: 600;
      border-left-color: var(--accent);
      background: var(--brand-tint);
    }
  }
}

.summary-card {
  height: 100%;
  padding: 22px;
}

.phase-list {
  margin: 0;
  padding-left: 1.1em;
  max-width: var(--measure);
  color: var(--ink-soft);
  line-height: 1.65;

  li + li {
    margin-top: 6px;
  }
}

.source-link {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  color: var(--ink);
  text-decoration: none;
  font-size: 0.925rem;
  transition: border-color 0.15s;

  &:hover {
    border-color: var(--brand);
  }
}
</style>
