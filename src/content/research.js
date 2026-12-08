// Conteúdo do documento "Internacionalização (i18n) – Quasar + FastAPI".
// Separado da página para facilitar edição e, depois, tradução.

export const meta = {
  title: 'Internacionalização (i18n) com Quasar e FastAPI',
  lead: 'O que já existe pronto, o que muda no front e no back, e um caminho proposto para traduzir a ferramenta.',
  tags: ['Quasar', 'vue-i18n', 'FastAPI', 'Pydantic'],
}

export const toc = [
  { id: 'resumo', label: 'Resumo executivo', icon: 'summarize' },
  { id: 'front', label: 'Front-end: Quasar', icon: 'web' },
  { id: 'back', label: 'Back-end: FastAPI', icon: 'dns' },
  { id: 'casos', label: 'O que muda no back', icon: 'rule' },
  { id: 'proposta', label: 'Proposta de abordagem', icon: 'route' },
  { id: 'decisoes', label: 'Decisões em aberto', icon: 'help_outline' },
  { id: 'limites', label: 'Limitações e fontes', icon: 'info' },
]

export const summary = [
  {
    icon: 'web',
    title: 'Front (Quasar)',
    status: 'Solução oficial',
    color: 'positive',
    text: 'O Quasar recomenda o vue-i18n e o CLI já oferece a opção na criação do projeto. Os language packs do Quasar traduzem os componentes internos (calendário, paginação, botões de diálogo) e são independentes do vue-i18n.',
  },
  {
    icon: 'dns',
    title: 'Back (FastAPI)',
    status: 'Sem i18n nativo',
    color: 'warning',
    text: 'Existem bibliotecas da comunidade (gettext/Babel, fastapi-i18n, pydantic-i18n, fastkit-i18n), mas nada oficial.',
  },
  {
    icon: 'alt_route',
    title: 'Só o front basta?',
    status: 'Depende',
    color: 'info',
    text: 'Se a API devolve só dados e códigos, basta o front. Se devolve textos legíveis (erros, e-mails, relatórios, PDFs, status do banco), o back também precisa de ajustes.',
  },
]

export const recommendation =
  'Traduzir a interface 100% no front com vue-i18n e fazer o back devolver códigos de erro estáveis em vez de frases. O back só traduz o que sai fora do navegador: e-mails, arquivos gerados e notificações.'

export const frontTools = [
  {
    item: 'vue-i18n',
    what: 'Biblioteca padrão de i18n do ecossistema Vue; traduz textos, pluraliza, formata datas e números.',
    note: 'Recomendada na documentação oficial do Quasar.',
  },
  {
    item: 'Opção no wizard do CLI',
    what: 'Cria boot file e pasta de traduções já configurados.',
    note: 'Se o projeto foi criado sem isso, dá para configurar manualmente.',
  },
  {
    item: 'Quasar Language Packs',
    what: 'Traduções dos componentes do próprio Quasar (inclui pt-BR).',
    note: 'Precisa ser trocado junto com o idioma do vue-i18n.',
  },
  {
    item: '@intlify/unplugin-vue-i18n',
    what: 'Plugin de build (Vite) para pré-compilar as mensagens.',
    note: 'Citado na documentação atual do Quasar com Vite; versões antigas usavam outro plugin.',
  },
]

export const frontSteps = [
  {
    title: 'Instalar',
    text: 'vue-i18n e, se o projeto usa @quasar/app-vite, o plugin @intlify/unplugin-vue-i18n.',
  },
  {
    title: 'Criar o boot file',
    text: 'src/boot/i18n instancia o createI18n e registra no app. Registrar o boot no quasar.config.',
  },
  {
    title: 'Organizar as traduções',
    text: 'Pasta src/i18n/ com um arquivo por idioma (pt-BR, en-US…) e um index que exporta todos.',
  },
  {
    title: 'Trocar textos fixos por chaves',
    text: "$t('chave') no template, ou useI18n() com t() no <script setup>.",
  },
  {
    title: 'Criar o seletor de idioma',
    text: 'Atualiza o locale do vue-i18n e o language pack do Quasar ($q.lang), carregado dinamicamente.',
  },
  {
    title: 'Persistir a escolha',
    text: 'Cookie, localStorage ou preferência salva no perfil do usuário.',
  },
]

export const frontAttention = [
  {
    title: 'Reatividade',
    text: 't() chamado fora de contexto reativo (por exemplo, guardado numa variável estática) não atualiza quando o idioma muda. Use computed ou chame direto no template.',
  },
  {
    title: 'Textos fora de componentes',
    text: 'Stores Pinia, serviços, interceptors do axios e rotas podem usar a instância global do i18n, mas isso precisa ser planejado.',
  },
  {
    title: 'Textos soltos no código',
    text: 'É o maior custo do projeto: achar e substituir textos fixos em componentes, Notify, Dialog, títulos de rotas, labels de tabelas e regras de validação.',
  },
  {
    title: 'Datas, números e moedas',
    text: 'Use os formatadores do vue-i18n (ou Intl) em vez de formatar na mão. Importa para pt-BR vs en-US.',
  },
  {
    title: 'Pluralização e interpolação',
    text: 'O vue-i18n cobre os dois. Evite concatenar strings.',
  },
  {
    title: 'Tamanho dos textos e RTL',
    text: 'Em alguns idiomas o texto fica mais longo e pode quebrar layouts. O Quasar tem suporte a RTL, relevante só se árabe ou hebraico entrarem no escopo.',
  },
  {
    title: 'Organização das chaves',
    text: 'Defina cedo uma convenção (modulo.tela.elemento) e divida os arquivos por módulo para não virar um arquivo gigante.',
  },
]

export const backOptions = [
  {
    name: 'gettext + Babel',
    how: 'Padrão consolidado do Python, com arquivos .po/.mo (pybabel extract/init/update/compile).',
    when: 'Projetos maiores, com tradutores profissionais e ferramentas que já leem .po.',
  },
  {
    name: 'fastapi-i18n',
    how: 'Dependência do FastAPI que lê o header Accept-Language e usa gettext; expõe a função _().',
    when: 'Caminho simples se já optarmos por gettext.',
  },
  {
    name: 'pydantic-i18n',
    how: 'Traduz as mensagens de erro do Pydantic e integra com o handler de RequestValidationError. Aceita loaders de dict, JSON, CSV ou Babel.',
    when: 'Manter o formato padrão de erro do FastAPI, mas traduzido.',
  },
  {
    name: 'fastkit-i18n / fastkit-core',
    how: 'Arquivos JSON de tradução, middleware de locale, campos traduzíveis em modelos SQLAlchemy/SQLModel e erros do Pydantic traduzidos.',
    when: 'Conteúdo do banco em vários idiomas. Ecossistema mais novo e menos consolidado.',
  },
  {
    name: 'Solução própria',
    how: 'Middleware que lê o idioma mais um dicionário simples de mensagens.',
    when: 'Volume pequeno de textos no back.',
  },
]

export const backCases = [
  {
    case: 'Toda a interface é traduzida no front; a API devolve só dados',
    need: 'Não',
    action: 'Nada a fazer.',
  },
  {
    case: 'Erros de negócio (ex.: "Usuário não encontrado")',
    need: 'Sim',
    action:
      'Mudança pequena: devolver um código de erro estável (ex.: USER_NOT_FOUND) e o front traduz. Evita traduzir em dois lugares.',
  },
  {
    case: 'Erros de validação do Pydantic (422)',
    need: 'Depende',
    action:
      'Opção A: o front mapeia o tipo do erro para a sua tradução. Opção B: o back traduz com pydantic-i18n.',
  },
  {
    case: 'Dados traduzíveis no banco (categorias, status, planos, descrições)',
    need: 'Sim',
    action:
      'A parte mais cara. Decidir entre tabela de traduções, coluna JSON por idioma ou tratar via chave no front.',
  },
  {
    case: 'E-mails, notificações push, SMS',
    need: 'Sim',
    action: 'Templates por idioma, usando o idioma do usuário.',
  },
  {
    case: 'PDFs, relatórios, planilhas exportadas',
    need: 'Sim',
    action: 'Gerar no idioma do usuário, incluindo formato de data e número.',
  },
  {
    case: 'Documentação automática (Swagger/OpenAPI)',
    need: 'Não',
    action: 'Normalmente fica em um único idioma.',
  },
  {
    case: 'Logs',
    need: 'Não',
    action: 'Manter em um idioma só, para facilitar o suporte.',
  },
]

export const principle =
  'O back devolve dados e códigos; o front decide o texto. O back só traduz o que o front não consegue traduzir.'

export const languageDetection =
  'O front envia o idioma no header Accept-Language em toda requisição; um interceptor do axios resolve isso em um lugar só. Quando o usuário tem idioma salvo no perfil, a preferência do perfil tem prioridade sobre o header.'

export const phases = [
  {
    title: 'Fase 0 · Levantamento',
    duration: '1 a 2 dias',
    icon: 'search',
    color: 'primary',
    items: [
      'Listar os idiomas desejados (pt-BR e en-US para começar?).',
      'Mapear onde o back devolve texto legível ao usuário.',
      'Dimensionar quantos textos fixos existem no front.',
    ],
  },
  {
    title: 'Fase 1 · Fundação no front',
    icon: 'construction',
    color: 'primary',
    items: [
      'Habilitar vue-i18n e o plugin de build; criar boot file e estrutura de pastas.',
      'Definir a convenção de chaves e o fluxo de tradução.',
      'Seletor de idioma com persistência, trocando também o language pack do Quasar.',
      'Interceptor do axios enviando Accept-Language.',
    ],
  },
  {
    title: 'Fase 2 · Migração dos textos do front',
    icon: 'sync_alt',
    color: 'primary',
    items: [
      'Substituir textos fixos módulo por módulo, começando pelas telas mais usadas.',
      'Formatar datas, números e moedas via i18n.',
      'Migração incremental: o idioma padrão segue funcionando enquanto as chaves são criadas.',
    ],
  },
  {
    title: 'Fase 3 · Ajustes no back',
    icon: 'dns',
    color: 'primary',
    items: [
      'Padronizar erros com código estável (mensagem em idioma padrão só como fallback).',
      'Decidir sobre as validações do Pydantic.',
      'Traduzir e-mails, exportações e conteúdo do banco, se aplicável.',
    ],
  },
  {
    title: 'Fase 4 · Qualidade',
    icon: 'fact_check',
    color: 'primary',
    items: [
      'Testes com idioma trocado, textos longos e formatos de data.',
      'Checagem automática de chaves faltando entre idiomas.',
    ],
  },
]

export const openQuestions = [
  'Quais idiomas e qual é o idioma padrão?',
  'O back devolve textos legíveis hoje? Onde (erros, e-mails, relatórios, banco)?',
  'O conteúdo do banco precisa ser multilíngue ou só a interface?',
  'O idioma do usuário será salvo no perfil ou só no navegador?',
  'Haverá tradutores externos? Se sim, vale considerar o formato .po (gettext) ou uma plataforma de tradução.',
  'Qual versão de Quasar (Vite ou Webpack), Vue e Pydantic usamos? Isso define pacotes e configuração.',
]

export const limitations = [
  'A pesquisa foi feita sem acesso ao código da ferramenta; as recomendações são gerais e devem ser ajustadas ao projeto.',
  'A configuração do front mudou entre versões do Quasar (Webpack vs Vite, plugins do vue-i18n). Confira a documentação da versão em uso antes de implementar.',
  'As bibliotecas de i18n para FastAPI são mantidas pela comunidade. Verifique manutenção recente e compatibilidade com a nossa versão de FastAPI e Pydantic antes de escolher.',
]

export const sources = [
  { label: 'Quasar: App Internationalization', url: 'https://quasar.dev/options/app-internationalization' },
  { label: 'Quasar: Language Packs', url: 'https://quasar.dev/options/quasar-language-packs' },
  { label: 'Vue I18n', url: 'https://vue-i18n.intlify.dev' },
  { label: 'pydantic-i18n', url: 'https://pydantic-i18n.boardpack.org' },
  { label: 'PyPI: fastapi-i18n', url: 'https://pypi.org/project/fastapi-i18n/' },
  { label: 'PyPI: fastkit-i18n', url: 'https://pypi.org/project/fastkit-i18n/' },
]
