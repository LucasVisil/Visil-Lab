// Gera as ilustrações SVG temáticas dos cursos (capas e módulos).
// Uso: node scripts/generate-lesson-art.mjs
// As artes usam as cores da marca Visil (style.css) e são salvas em public/images/.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outLessons = join(root, 'public', 'images', 'lessons')
const outCovers = join(root, 'public', 'images', 'covers')
mkdirSync(outLessons, { recursive: true })
mkdirSync(outCovers, { recursive: true })

const BLUE = '#0a32dc'
const BLUE_LIGHT = '#3b5cff'
const CYAN = '#14bef0'
const CYAN_LIGHT = '#5fdbff'

function svg({ label, sub, icon }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b1226"/>
      <stop offset="1" stop-color="#101c3f"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${BLUE_LIGHT}"/>
      <stop offset="1" stop-color="${CYAN}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.72" cy="0.42" r="0.55">
      <stop offset="0" stop-color="${CYAN}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="${CYAN}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity="0.045"/>
    </pattern>
  </defs>
  <rect width="800" height="450" fill="url(#bg)"/>
  <rect width="800" height="450" fill="url(#grid)"/>
  <rect width="800" height="450" fill="url(#glow)"/>
  <circle cx="708" cy="64" r="130" fill="${BLUE}" fill-opacity="0.16"/>
  <circle cx="80" cy="410" r="100" fill="${CYAN}" fill-opacity="0.10"/>
  <g transform="translate(455,90)">${icon}</g>
  <rect x="56" y="300" width="64" height="6" rx="3" fill="url(#accent)"/>
  <text x="56" y="352" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="#f4f7ff">${label}</text>
  <text x="56" y="388" font-family="Arial, Helvetica, sans-serif" font-size="19" fill="#9fb0d8">${sub}</text>
  <text x="744" y="422" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" letter-spacing="3" fill="#5b6ea3">VISIL</text>
</svg>
`
}

// Ícones desenhados num quadro de 260x260 (stroke branco/ciano, estilo linha).
const S = `fill="none" stroke="#eaf2ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`
const SC = `fill="none" stroke="${CYAN_LIGHT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`

const icons = {
  cpu: `<rect x="60" y="60" width="140" height="140" rx="16" ${S}/><rect x="98" y="98" width="64" height="64" rx="8" ${SC}/>
    <path d="M85 60V28M130 60V28M175 60V28M85 232V200M130 232V200M175 232V200M60 85H28M60 130H28M60 175H28M232 85H200M232 130H200M232 175H200" ${S}/>`,
  peripherals: `<rect x="30" y="40" width="150" height="100" rx="10" ${S}/><path d="M75 175h60M105 140v35" ${S}/>
    <rect x="196" y="90" width="48" height="86" rx="22" ${SC}/><path d="M220 108v22" ${SC}/><path d="M30 200h150" ${SC}/>`,
  build: `<rect x="40" y="36" width="110" height="190" rx="12" ${S}/><circle cx="95" cy="80" r="14" ${SC}/><path d="M70 130h50M70 160h50M70 190h30" ${S}/>
    <path d="M188 110l44 44M232 110l-44 44" ${SC}/><circle cx="210" cy="132" r="44" ${S}/>`,
  folders: `<path d="M36 84V64a12 12 0 0112-12h48l18 20h84a12 12 0 0112 12v96a12 12 0 01-12 12H48a12 12 0 01-12-12z" ${S}/>
    <path d="M60 224h150a12 12 0 0012-12v-76" ${SC}/>`,
  bios: `<rect x="44" y="44" width="172" height="172" rx="16" ${S}/><path d="M84 100h92M84 132h92M84 164h52" ${SC}/>
    <circle cx="196" cy="196" r="40" fill="#0b1226" stroke="${CYAN_LIGHT}" stroke-width="7"/><path d="M196 176v20l14 10" ${SC}/>`,
  browser: `<rect x="36" y="52" width="188" height="156" rx="14" ${S}/><path d="M36 92h188" ${S}/><circle cx="60" cy="72" r="6" fill="${CYAN_LIGHT}"/><circle cx="82" cy="72" r="6" fill="${CYAN_LIGHT}"/>
    <circle cx="130" cy="150" r="38" ${SC}/><path d="M92 150h76M130 112c14 12 14 64 0 76-14-12-14-64 0-76z" ${SC}/>`,
  shield: `<path d="M130 32l84 30v66c0 56-36 88-84 104-48-16-84-48-84-104V62z" ${S}/><path d="M98 132l24 24 44-48" ${SC}/>`,
  research: `<circle cx="112" cy="112" r="64" ${S}/><path d="M158 158l62 62" ${S}/><path d="M88 112h48M112 88v48" ${SC}/>`,
  document: `<path d="M64 32h94l50 50v146a12 12 0 01-12 12H64a12 12 0 01-12-12V44a12 12 0 0112-12z" ${S}/><path d="M158 32v50h50" ${S}/>
    <path d="M84 130h92M84 160h92M84 190h56" ${SC}/>`,
  slides: `<rect x="36" y="48" width="188" height="128" rx="12" ${S}/><path d="M130 176v40M100 232h60" ${S}/>
    <path d="M70 140V96M110 140v-24M150 140V88M190 140v-40" ${SC}/>`,
  blog: `<rect x="40" y="40" width="180" height="180" rx="14" ${S}/><path d="M72 88h116M72 120h116M72 152h72" ${SC}/>
    <path d="M196 156l28 28-44 16 16-44z" fill="#0b1226" stroke="#eaf2ff" stroke-width="7" stroke-linejoin="round"/>`,
  trophy: `<path d="M90 44h80v56a40 40 0 01-80 0z" ${S}/><path d="M90 60H56a34 34 0 0034 40M170 60h34a34 34 0 01-34 40" ${SC}/>
    <path d="M130 140v36M100 216h60M110 176h40l10 40h-60z" ${S}/>`,
  pos: `<rect x="52" y="120" width="156 " height="100" rx="12" ${S}/><path d="M52 156h156" ${S}/><path d="M84 188h40" ${SC}/>
    <path d="M84 120l16-64h60l16 64" ${S}/><path d="M118 88h24" ${SC}/>`,
  spreadsheet: `<rect x="40" y="44" width="180" height="172" rx="12" ${S}/><path d="M40 92h180M40 140h180M40 188h180M100 44v172M160 44v172" ${SC} stroke-opacity="0.9"/>`,
  survey: `<rect x="52" y="36" width="156" height="188" rx="14" ${S}/><path d="M96 24h68v24H96z" fill="#0b1226" stroke="#eaf2ff" stroke-width="7"/>
    <path d="M84 96h56M84 128h72M84 160h40" ${SC}/><path d="M156 186l14 14 26-30" ${SC}/>`,
  code: `<path d="M92 76l-56 54 56 54M168 76l56 54-56 54M146 56l-32 148" ${S}/>`,
  video: `<rect x="36" y="60" width="188" height="140" rx="14" ${S}/><path d="M112 100l52 30-52 30z" fill="${CYAN_LIGHT}" stroke="none"/>
    <path d="M56 232h148" ${SC}/><path d="M84 232v-16M130 232v-24M176 232v-16" ${SC}/>`,
  pitch: `<circle cx="130" cy="84" r="34" ${S}/><path d="M74 216c0-40 25-62 56-62s56 22 56 62" ${S}/>
    <path d="M196 64l36-20v72l-36-20" ${SC}/>`,
  maintenance: `<rect x="36" y="72" width="130" height="116" rx="12" ${S}/><circle cx="80" cy="130" r="18" ${SC}/><path d="M120 112h24M120 148h24" ${SC}/>
    <path d="M190 180a34 34 0 10-20-20l-42 42 20 20z" fill="#0b1226" stroke="#eaf2ff" stroke-width="7" stroke-linejoin="round"/>`,
  printer: `<rect x="60" y="96" width="140" height="80" rx="10" ${S}/><path d="M84 96V48h92v48M84 176v40h92v-40" ${S}/>
    <circle cx="180" cy="120" r="7" fill="${CYAN_LIGHT}"/><path d="M100 196h60" ${SC}/>`,
  email: `<rect x="36" y="68" width="188" height="124" rx="12" ${S}/><path d="M36 80l94 66 94-66" ${SC}/><path d="M60 216h140" ${SC}/>`,
  https: `<circle cx="130" cy="120" r="84" ${S}/><path d="M46 120h168M130 36c30 24 30 144 0 168-30-24-30-144 0-168z" ${S}/>
    <rect x="150" y="150" width="76" height="60" rx="10" fill="#0b1226" stroke="${CYAN_LIGHT}" stroke-width="7"/><path d="M164 150v-14a24 24 0 0148 0v14" ${SC}/>`,
  social: `<rect x="84" y="32" width="92" height="196 " rx="18" ${S}/><path d="M118 44h24" ${S}/>
    <path d="M116 106l40 24-40 24z" fill="${CYAN_LIGHT}" stroke="none"/><path d="M108 196h44" ${SC}/>`,
  clapper: `<rect x="40" y="104" width="180" height="104" rx="12" ${S}/><path d="M40 104l180-40-10-36L36 66z" ${S}/>
    <path d="M84 92l24-34M132 82l24-34M180 72l24-34" ${SC}/><path d="M108 136l44 26-44 26z" fill="${CYAN_LIGHT}" stroke="none"/>`,
  checklist: `<rect x="48" y="36" width="164" height="188" rx="14" ${S}/><path d="M76 92l14 14 26-28M76 152l14 14 26-28" ${SC}/>
    <path d="M136 100h48M136 160h48" ${S}/>`,
  keyboard: `<rect x="20" y="70" width="220" height="130" rx="16" ${S}/>
    <path d="M52 106h20M92 106h20M132 106h20M172 106h36M52 142h20M92 142h20M132 142h20M172 142h36" ${SC}/>
    <path d="M84 178h92" ${S}/>`,
  toc: `<rect x="40" y="30" width="180" height="200" rx="14" ${S}/>
    <path d="M72 78h76M72 116h76M72 154h76M72 192h48" ${SC}/>
    <path d="M176 78h16M176 116h16M176 154h16" ${S}/>`,
  logic: `<circle cx="60" cy="130" r="22" ${S}/><circle cx="200" cy="72" r="22" ${SC}/><circle cx="200" cy="188" r="22" ${SC}/>
    <path d="M82 130h34M116 130V88a16 16 0 0116-16h46M116 130v42a16 16 0 0016 16h46" ${S}/>`,
  lookup: `<rect x="36" y="44" width="188" height="172" rx="14" ${S}/><path d="M36 92h188M112 44v172" ${SC}/>
    <circle cx="168" cy="150" r="30" ${S}/><path d="M190 172l26 26" ${S}/>`,
  motion: `<circle cx="66" cy="130" r="36" ${S}/><rect x="158" y="94" width="72" height="72" rx="12" ${SC}/>
    <path d="M110 130h34M132 116l14 14-14 14" ${S}/>`,
  teams: `<circle cx="94" cy="82" r="30" ${S}/><path d="M40 190c0-32 24-54 54-54s54 22 54 54" ${S}/>
    <circle cx="186" cy="100" r="24" ${SC}/><path d="M148 186c4-26 22-42 44-42s40 16 44 42" ${SC}/>`,
  dashboard: `<rect x="34" y="44" width="192" height="172" rx="14" ${S}/><path d="M34 88h192" ${S}/>
    <path d="M70 186V132M110 186V108M150 186V148M190 186V96" ${SC}/>`,
  briefcase: `<rect x="34" y="80" width="192" height="140" rx="16" ${S}/><path d="M100 80V58a14 14 0 0114-14h32a14 14 0 0114 14v22" ${S}/>
    <path d="M34 138h192" ${SC}/><rect x="112" y="122" width="36" height="32" rx="8" fill="#0b1226" stroke="${CYAN_LIGHT}" stroke-width="7"/>`,
}

const artworks = [
  // Fase 1
  ['lessons/f1-m01.svg', 'Entendendo o Computador', 'CPU, RAM, armazenamento e placa-mãe', icons.cpu],
  ['lessons/f1-m02.svg', 'A Função de Cada Peça', 'Periféricos de entrada e saída', icons.peripherals],
  ['lessons/f1-m03.svg', 'Montagem do Computador', 'Ordem das peças e conexões', icons.build],
  ['lessons/f1-m04.svg', 'Pastas e Arquivos', 'Área de Trabalho e automação .BAT', icons.folders],
  ['lessons/f1-m05.svg', 'BIOS e Interface', 'Arquivos, pastas e robocopy', icons.bios],
  ['lessons/f1-m06.svg', 'Navegador e Internet', 'Atalhos e primeira página HTML', icons.browser],
  ['lessons/f1-m07.svg', 'Sites Seguros', 'HTTPS, golpes e boas fontes', icons.shield],
  ['lessons/f1-m08.svg', 'Pesquisa e Temas', 'Método de pesquisa com IA', icons.research],
  ['lessons/f1-m09.svg', 'Documentos no Word', 'Formatação ABNT e sumário', icons.document],
  ['lessons/f1-m10.svg', 'Montagem de Slides', 'PowerPoint e roteiro de fala', icons.slides],
  ['lessons/f1-m11.svg', 'Criar o Blog', 'Publicação de conteúdo na internet', icons.blog],
  ['lessons/f1-m12.svg', 'Fechamento do Curso', 'Projeto integrador e apresentação', icons.trophy],
  // Fase 2
  ['lessons/f2-m01.svg', 'Gestão Comercial e PDV', 'Cadastro, vendas, estoque e caixa', icons.pos],
  ['lessons/f2-m02.svg', 'Excel Intermediário', 'Tabelas, filtros e gráficos', icons.spreadsheet],
  ['lessons/f2-m03.svg', 'Pesquisa e Análise de Dados', 'Coleta, tabulação e decisão', icons.survey],
  ['lessons/f2-m04.svg', 'HTML e Web', 'HTML, CSS, JavaScript e jogos', icons.code],
  ['lessons/f2-m05.svg', 'CapCut — Edição de Vídeo', 'Corte, legendas e exportação', icons.video],
  ['lessons/f2-m06.svg', 'Pitch Profissional', 'Portfólio e apresentação final', icons.pitch],
  // Fase 3
  ['lessons/f3-m01.svg', 'Manutenção de Sistemas', 'BIOS/UEFI, boot, partições e backup', icons.maintenance],
  ['lessons/f3-m02.svg', 'Softwares e Periféricos', 'Drivers, spooler e otimização', icons.printer],
  ['lessons/f3-m03.svg', 'Rotinas Administrativas', 'PDF, e-mail profissional e currículo', icons.email],
  ['lessons/f3-m04.svg', 'Navegação Estratégica', 'HTTPS, ETEC e aprendizado contínuo', icons.https],
  ['lessons/f3-m05.svg', 'Criador de Conteúdo', 'Redes sociais e roteiros com IA', icons.social],
  ['lessons/f3-m06.svg', 'Mão na Massa', 'Gravação, edição e postagem', icons.clapper],
  ['lessons/f3-m07.svg', 'O Checklist do Mestre', 'Projeto final integrador', icons.checklist],
  // Informática para Escritório
  ['lessons/esc-m01.svg', 'Escritório Digital', 'Hardware, software, pastas e extensões', icons.folders],
  ['lessons/esc-m02.svg', 'Atalhos de Ouro', 'O teclado como ferramenta de produtividade', icons.keyboard],
  ['lessons/esc-m03.svg', 'Word I — Fundamentos', 'Formatação profissional e ofícios', icons.document],
  ['lessons/esc-m04.svg', 'Word II — Documentos Longos', 'Seções, sumário automático e tabelas', icons.toc],
  ['lessons/esc-m05.svg', 'Excel I — O Poder das Células', 'Tipos de dados, fórmulas e AutoSoma', icons.spreadsheet],
  ['lessons/esc-m06.svg', 'Excel II — Lógica e Análise', 'MÉDIA, MÁX, Função SE e filtros', icons.logic],
  ['lessons/esc-m07.svg', 'Excel III — Dados Avançados', 'PROCV, validação e tabelas dinâmicas', icons.lookup],
  ['lessons/esc-m08.svg', 'PowerPoint I — Design', 'Layouts, SmartArt e padronização', icons.slides],
  ['lessons/esc-m09.svg', 'PowerPoint II — Storytelling', 'Morph, animações e hiperlinks', icons.motion],
  ['lessons/esc-m10.svg', 'Outlook e Gestão de Tempo', 'Assinaturas, regras e calendário', icons.email],
  ['lessons/esc-m11.svg', 'Teams e Trabalho Híbrido', 'Canais, OneDrive e coautoria', icons.teams],
  ['lessons/esc-m12.svg', 'Power BI — Análise de Dados', 'Dashboards e gráficos interativos', icons.dashboard],
  ['lessons/esc-m13.svg', 'Projeto Final Integrador', 'Kit de Onboarding da empresa', icons.briefcase],
  // Capas
  ['covers/fase1.svg', 'Fase 1 — Iniciando na Informática', 'Do zero ao primeiro projeto completo', icons.cpu],
  ['covers/fase2.svg', 'Fase 2 — Informática Intermediária', 'Gestão, dados, web e vídeo', icons.spreadsheet],
  ['covers/fase3.svg', 'Fase 3 — Informática Avançada', 'Manutenção, carreira e conteúdo', icons.maintenance],
  ['covers/escritorio.svg', 'Informática para Escritório', 'Word, Excel, PowerPoint, Outlook, Teams e Power BI', icons.briefcase],
]

for (const [file, label, sub, icon] of artworks) {
  writeFileSync(join(root, 'public', 'images', file), svg({ label, sub, icon }))
  console.log('ok', file)
}
console.log(`\n${artworks.length} imagens geradas em public/images/`)
