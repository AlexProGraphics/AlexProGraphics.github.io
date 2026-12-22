import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight, ExternalLink, Github, Layers3, LockKeyhole, Mail, Pause, Play, Search, Terminal, X } from 'lucide-react'
import { bi, deploymentProfile, projects } from './data'
import type { Bilingual, Lang, Project } from './data'
import { DeploymentFeature } from './DeploymentProfile'
import ForecastCanvas from './ForecastCanvas'
import HermesDiagram from './HermesDiagram'

const workFilters = [
  { id: 'all', name: bi('Todo', 'All') },
  { id: 'systems', name: bi('IA y decisión', 'AI & decisions') },
  { id: 'products', name: bi('Productos y herramientas', 'Products & tools') },
] as const
type WorkFilter = typeof workFilters[number]['id']
const decisionSystems = new Set(['hermes', 'gridedge', 'forecast', 'oddslens'])
const matchesFilter = (project: Project, filter: WorkFilter) =>
  filter === 'all' || decisionSystems.has(project.id) === (filter === 'systems')

const GITHUB = 'https://github.com/AlexProGraphics'
const EMAIL = 'mailto:amdelamorena@gmail.com'
const shortcut = /Mac|iPhone|iPad|iPod/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'
const ease = [.22, 1, .36, 1] as const
function useReveal() {
  const reduced = useReducedMotion()
  return reduced ? { initial: false as const } : { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .1 }, transition: { duration: .65, ease } }
}
function initialLang(): Lang {
  const query = new URLSearchParams(location.search).get('lang')
  if (query === 'es' || query === 'en') return query
  try { return localStorage.getItem('portfolio-lang') === 'en' ? 'en' : 'es' } catch { return 'es' }
}
function goToSection(id: string) {
  // Run after the palette unmounts and restores its previous focus.
  setTimeout(() => {
    const section = document.getElementById(id)
    section?.focus({ preventScroll: true })
    section?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }, 0)
}

function Dialog({ children, onClose, label, className = '' }: { children: ReactNode; onClose: () => void; label: string; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const dialog = ref.current!
    const prior = document.activeElement as HTMLElement | null
    dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusables = () => Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex="0"]')).filter(el => el.tabIndex >= 0 && el.getClientRects().length > 0)
    const contain = (event: FocusEvent) => { if (!dialog.contains(event.target as Node)) (focusables()[0] ?? dialog).focus() }
    const trap = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const items = focusables(), index = items.indexOf(document.activeElement as HTMLElement)
      event.preventDefault()
      if (!items.length) dialog.focus()
      else items[index < 0 ? (event.shiftKey ? items.length - 1 : 0) : (index + (event.shiftKey ? -1 : 1) + items.length) % items.length].focus()
    }
    dialog.addEventListener('keydown', trap); document.addEventListener('focusin', contain)
    return () => { dialog.removeEventListener('keydown', trap); document.removeEventListener('focusin', contain); dialog.close(); document.body.style.overflow = overflow; if (prior?.isConnected) prior.focus({ preventScroll: true }) }
  }, [])
  return <dialog ref={ref} className={`dialog ${className}`} aria-label={label} onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <motion.div initial={reduced ? false : { opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: reduced ? 0 : .22 }} className="dialog-inner">{children}</motion.div>
  </dialog>
}

function ProjectArt({ id, lang }: { id: string; lang: Lang }) {
  if (id === 'hermes') return <HermesDiagram lang={lang} decorative/>
  if (id === 'forecast') return <div className="ledger-art" aria-hidden="true"><div className="ledger-head"><span>forecast_ledger.sqlite</span><LockKeyhole size={13}/></div>{['prediction.created', 'calibration.verified', 'merkle.sealed'].map((s, i) => <div className="ledger-row" key={s}><span className="ledger-index">00{i + 1}</span><span>{s}</span><Check size={12}/></div>)}<div className="ledger-hash">SHA-256 <span>9e71…a8f2</span><span>{lang === 'es' ? 'SOLO ANEXADO' : 'APPEND ONLY'}</span></div></div>
  if (id === 'oddslens') return <div className="odds-art" aria-hidden="true"><div className="odds-bar"><span>Ensemble</span><div><i style={{ width: '92%' }}/></div><b>0.9765</b></div><div className="odds-bar benchmark"><span>Pinnacle</span><div><i style={{ width: '86%' }}/></div><b>0.9498</b></div><div className="art-note">LOG-LOSS ↓ <span>{lang === 'es' ? 'EVIDENCIA > NARRATIVA' : 'BENCHMARK > NARRATIVE'}</span></div></div>
  if (id === 'frontera') return <div className="health-art" aria-hidden="true"><div className="health-orbit"><div/><div/><span>F<span>{lang === 'es' ? 'EN LOCAL' : 'ON DEVICE'}</span></span></div><svg viewBox="0 0 340 70"><path d="M0 38H80l8-12 10 32 13-51 12 43 10-12h35l8-8 10 16 10-24 11 16h133"/></svg><span className="health-privacy"><LockKeyhole size={11}/> {lang === 'es' ? 'SIN NUBE. SOLO TÚ.' : 'NO CLOUD. JUST YOU.'}</span></div>
  if (id === 'gssa') return <div className="allocation-art" aria-hidden="true">{['01', '02', '03', '04'].map((n, i) => <div key={n}><span>{n}</span>{[0, 1, 2].map(j => <i key={j} className={(i + j) % 3 === 0 ? 'filled' : ''}/>)}</div>)}<span className="allocation-line">{lang === 'es' ? 'PERSONAS → EQUIPOS → TRABAJO REAL' : 'PEOPLE → TEAMS → REAL WORK'}</span></div>
  if (id === 'webx') return <div className="terminal-art" aria-hidden="true"><p><span>❯</span> webx extract &lt;url&gt;</p><p className="terminal-muted">✓ {lang === 'es' ? 'robots.txt respetado' : 'robots.txt respected'}</p><p className="terminal-muted">✓ markdown · json · sqlite</p><p><span>❯</span><i/></p></div>
  return <div className="grid-art" aria-hidden="true"><div className="grid-art-top"><span>{lang === 'es' ? 'MIBEL / MESA DE DECISIÓN' : 'MIBEL / DECISION DESK'}</span><span>Q10 — Q90</span></div><svg viewBox="0 0 600 150" preserveAspectRatio="none"><defs><linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ccff8b" stopOpacity=".25"/><stop offset="1" stopColor="#ccff8b" stopOpacity=".015"/></linearGradient></defs><path d="M0 98 35 80 70 88 110 55 145 62 180 38 215 49 250 21 285 40 320 28 355 45 390 12 425 24 460 8 500 18 540 5 600 10V120L540 97 500 108 460 85 425 100 390 76 355 103 320 83 285 91 250 65 215 88 180 72 145 97 110 85 70 116 35 105 0 116Z" fill="url(#band)"/><path d="m0 108 35-17 35 11 40-32 35 8 35-23 35 13 35-25 35 24 35-12 35 18 35-29 35 16 35-21 40 18 40-14 60 14" fill="none" stroke="#ccff8b" strokeWidth="2" vectorEffect="non-scaling-stroke"/></svg><div className="grid-art-bottom"><span>INGEST</span><i/><span>FORECAST</span><i/><span>BACKTEST</span><i/><span>DECIDE</span></div></div>
}

function ProjectCard({ project, lang, open }: { project: Project; lang: Lang; open: () => void }) {
  const reveal = useReveal()
  const [spot, setSpot] = useState({ x: -300, y: -300 })
  return <motion.button {...reveal} className={`project-card project-${project.id} accent-${project.color}`} onClick={open} onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setSpot({ x: e.clientX - r.left, y: e.clientY - r.top }) }} style={{ '--spot-x': `${spot.x}px`, '--spot-y': `${spot.y}px` } as CSSProperties} aria-label={`${lang === 'es' ? 'Ver caso de' : 'View case study:'} ${project.name}`}>
    <div className="card-spotlight"/><div className="card-meta"><span>{project.category[lang]}</span><span className="card-open"><ArrowUpRight size={18}/></span></div>
    <h3>{project.name}<span>{project.id === 'webx' ? '_' : ''}</span></h3>
    <p className="card-description">{project.description[lang]}</p>
    <ProjectArt id={project.id} lang={lang}/>
    <div className="card-footer"><div className="tags">{project.stack.slice(0, 3).map(s => <span key={s}>{s}</span>)}</div><span className="case-label">{lang === 'es' ? 'Explorar caso' : 'Explore case'} <ArrowRight size={13}/></span></div>
  </motion.button>
}

function CaseStudy({ project, lang, onClose }: { project: Project; lang: Lang; onClose: () => void }) {
  const [tab, setTab] = useState<'architecture' | 'decisions' | 'evidence'>('architecture')
  const t = (s: Bilingual) => s[lang]
  return <Dialog label={`${project.name} — ${lang === 'es' ? 'caso de estudio' : 'case study'}`} onClose={onClose} className={`case-dialog accent-${project.color}`}>
    <div className="modal-top"><span className="eyebrow">{t(bi('CASO DE ESTUDIO', 'CASE STUDY'))} / {project.category[lang]}</span><button className="icon-button" onClick={onClose} aria-label={lang === 'es' ? 'Cerrar caso' : 'Close case study'}><X size={21}/></button></div>
    <h2>{project.name}</h2><p className="modal-lead">{project.description[lang]}</p>
    <div className="modal-metric"><span>{project.metric[lang]}</span><p>{project.metricLabel[lang]}</p></div>
    <h3 className="eyebrow">01 / {lang === 'es' ? 'EL PROBLEMA REAL' : 'THE REAL PROBLEM'}</h3><p className="problem-copy">{project.problem[lang]}</p>
    <div className="case-tabs" role="tablist" aria-label={lang === 'es' ? 'Detalle del proyecto' : 'Project details'}>{(['architecture', 'decisions', 'evidence'] as const).map(key => <button key={key} id={`tab-${key}`} role="tab" aria-controls="case-panel" aria-selected={tab === key} tabIndex={tab === key ? 0 : -1} onKeyDown={event => { const keys = ['architecture', 'decisions', 'evidence'] as const; const index = keys.indexOf(tab); const next = event.key === 'ArrowRight' ? (index + 1) % 3 : event.key === 'ArrowLeft' ? (index + 2) % 3 : event.key === 'Home' ? 0 : event.key === 'End' ? 2 : -1; if (next >= 0) { event.preventDefault(); setTab(keys[next]); document.getElementById(`tab-${keys[next]}`)?.focus() } }} onClick={() => setTab(key)}>{key === 'architecture' ? t(bi('Arquitectura', 'Architecture')) : key === 'decisions' ? t(bi('Decisiones', 'Decisions')) : t(bi('Evidencia', 'Evidence'))}</button>)}</div>
    <div className="case-panel" id="case-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab}>{tab === 'architecture' ? <>
      {project.id === 'hermes' && <HermesDiagram lang={lang}/>}
      <div className="architecture-flow">{project.architecture.map((step, i) => <div key={step.en}><span>0{i + 1}</span><p>{step[lang]}</p>{i < project.architecture.length - 1 && <ArrowDown size={15}/>}</div>)}</div>
    </> : <ul className="detail-list">{project[tab].map(item => <li key={item.en}><Check size={16}/><p>{item[lang]}</p></li>)}</ul>}</div>
    <div className="modal-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
    <div className="modal-bottom"><span><LockKeyhole size={13}/>{lang === 'es' ? 'Código privado' : 'Private repo'}</span>{project.link ? <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">{project.linkLabel?.[lang]} <ExternalLink size={14}/></a> : <a className="text-link" href={GITHUB} target="_blank" rel="noopener noreferrer">{lang === 'es' ? 'Perfil de GitHub' : 'GitHub profile'} <ArrowUpRight size={15}/></a>}</div>
  </Dialog>
}

const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

function Palette({ lang, close, openProject, switchLang }: { lang: Lang; close: () => void; openProject: (p: Project) => void; switchLang: () => void }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const searchQuery = normalize(query.trim())
  const exactMatch = (label: string) => Number(normalize(label) === searchQuery)
  const keywords: Record<string, string> = {
    hermes: 'multiagente multi-agent guardrails calendario calendar codigo abierto open source scout',
    gridedge: 'energia energy electricity forecasting MIBEL mercado electrico',
    forecast: 'probabilidad probability forecasting calibracion calibration auditoria audit PLACSP contratacion publica public procurement',
    oddslens: 'futbol football sports integrity integridad apuestas betting mercados markets',
    frontera: 'salud health biometria biometrics iOS privacidad privacy',
    gssa: 'scout equipos teams asignacion allocation produccion production',
    webx: 'web extraction extraccion CLI busqueda search scraping'
  }
  const options = [
    ...projects.map(p => ({ id: p.id, label: p.name, hint: p.stack.join(' · '), search: [p.name, p.category.es, p.category.en, p.description.es, p.description.en, ...p.stack, keywords[p.id]].join(' '), run: () => { close(); openProject(p) } })),
    { id: 'deployment', label: deploymentProfile.headline, hint: deploymentProfile.roles, search: `${deploymentProfile.headline} ${deploymentProfile.roles} despliegue producción`, run: () => { close(); goToSection('deployment') } },
    { id: 'approach', label: lang === 'es' ? 'Mi enfoque' : 'My approach', hint: '01 → 04', search: 'mi enfoque my approach metodologia method', run: () => { close(); goToSection('approach') } },
    { id: 'contact', label: lang === 'es' ? 'Contacto' : 'Contact', hint: 'Email · GitHub', search: 'contacto contact email correo github amdelamorena@gmail.com', run: () => { close(); goToSection('contact') } },
    { id: 'lang', label: lang === 'es' ? 'Switch to English' : 'Cambiar a español', hint: 'ES / EN', search: 'idioma language español espanol spanish english ingles cambiar switch', run: () => { switchLang(); close() } },
  ].filter(o => exactMatch(o.label) || normalize(o.search).includes(searchQuery))
    .sort((a, b) => exactMatch(b.label) - exactMatch(a.label))
  useEffect(() => {
    document.getElementById(options[selected] ? `cmd-${options[selected].id}` : '')?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [selected, query])
  return <Dialog label={lang === 'es' ? 'Paleta de comandos' : 'Command palette'} onClose={close} className="palette-dialog">
    <div className="palette-search"><Search size={19}/><input autoFocus aria-label={lang === 'es' ? 'Buscar proyectos y acciones' : 'Search projects and actions'} placeholder={lang === 'es' ? '¿Qué quieres explorar?' : 'What would you like to explore?'} value={query} onChange={e => { setQuery(e.target.value); setSelected(0) }} onKeyDown={e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(n => Math.min(n + 1, Math.max(0, options.length - 1))) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(n => Math.max(n - 1, 0)) }
      if (e.key === 'Enter') { e.preventDefault(); options[selected]?.run() }
    }} aria-controls="command-results" aria-activedescendant={options[selected] ? `cmd-${options[selected].id}` : undefined} role="combobox" aria-expanded="true" aria-autocomplete="list"/><button onClick={close} className="key" aria-label={lang === 'es' ? 'Cerrar búsqueda' : 'Close search'}>ESC</button></div>
    <div id="command-results" className="palette-results" role="listbox" aria-label={lang === 'es' ? 'Resultados' : 'Results'}>{options.map((option, i) => <button id={`cmd-${option.id}`} role="option" aria-selected={selected === i} className={i === selected ? 'selected' : ''} key={option.id} onClick={option.run} onPointerMove={() => setSelected(i)}><span><ChevronRight size={15}/>{option.label}</span><small>{option.hint}</small></button>)}{!options.length && <p className="no-results">{lang === 'es' ? 'Sin resultados. Prueba Python, Swift o energía.' : 'No results. Try Python, Swift or energy.'}</p>}</div>
    <div className="palette-bottom"><span>↑ ↓ {lang === 'es' ? 'navegar' : 'navigate'}</span><span>↵ {lang === 'es' ? 'abrir' : 'open'}</span><span>ESC {lang === 'es' ? 'cerrar' : 'close'}</span></div>
  </Dialog>
}
export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const reduced = useReducedMotion()
  const reveal = useReveal()
  const [project, setProject] = useState<Project | null>(null)
  const [palette, setPalette] = useState(false)
  const [paused, setPaused] = useState(false)
  const [horizon, setHorizon] = useState(42)
  const [filter, setFilter] = useState<WorkFilter>('all')
  const t = (s: Bilingual) => s[lang]
  const toggleLang = () => {
    const next = lang === 'es' ? 'en' : 'es'
    setLang(next)
    try { localStorage.setItem('portfolio-lang', next) } catch { /* Storage may be unavailable in privacy mode. */ }
    const url = new URL(location.href)
    if (url.searchParams.has('lang')) { url.searchParams.set('lang', next); history.replaceState(null, '', url) }
  }
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!project) setPalette(p => !p) } }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [project])
  const filtered = projects.filter(p => matchesFilter(p, filter))
  return <MotionConfig reducedMotion="user"><a href="#main" className="skip-link">{t(bi('Saltar al contenido', 'Skip to content'))}</a>
    <div className="site-shell"><header className="site-header"><a href="#" className="brand" aria-label={t(bi('Alejandro Muñoz — inicio', 'Alejandro Muñoz — home'))}><span className="monogram">am<span>.</span></span><span className="brand-label">ALEJANDRO MUÑOZ<span>FORWARD DEPLOYED ENGINEER</span></span></a><nav aria-label={t(bi('Navegación principal', 'Main navigation'))}><a href="#work">{t(bi('Proyectos', 'Work'))}</a><a href="#approach">{t(bi('Enfoque', 'Approach'))}</a><a href="#contact">{t(bi('Contacto', 'Contact'))}</a></nav><div className="header-tools"><button className="language-button" onClick={toggleLang} aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}><span className={lang === 'es' ? 'active' : ''}>ES</span><span className="slash">/</span><span className={lang === 'en' ? 'active' : ''}>EN</span></button><button className="command-button" onClick={() => setPalette(true)} aria-label={t(bi('Abrir paleta de comandos', 'Open command palette'))}><span>{shortcut}</span></button></div></header>
    <main id="main"><section className="hero" aria-labelledby="hero-title"><motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .8, ease }}><div className="eyebrow hero-eyebrow"><i className="status-dot"/>{t(bi('INGENIERÍA CON LOS PIES EN LA REALIDAD', 'ENGINEERING, GROUNDED IN REALITY'))}</div><h1 id="hero-title">{lang === 'es' ? <>Del dato crudo.<br/>A decisiones<br/><span>reales.</span><span className="title-cursor">_</span></> : <>From raw data.<br/>To real-world<br/><span>decisions.</span><span className="title-cursor">_</span></>}</h1><p className="hero-role">Forward Deployed Engineer</p><p className="hero-description">{t(bi('Soy Alejandro Muñoz de la Morena. Construyo sistemas de datos y agentes de IA sobre herramientas de código abierto. Los llevo de la idea a producción con controles y resultados verificables.', 'I’m Alejandro Muñoz de la Morena. I build data systems and AI agents on open-source tools. I take them from prototype to production with guardrails and verifiable results.'))}</p><div className="hero-actions"><a className="button-primary" href="#work">{t(bi('Explorar proyectos', 'Explore my work'))}<ArrowDown size={16}/></a><a className="github-link" href={GITHUB} target="_blank" rel="noopener noreferrer"><Github size={17}/>GitHub<ArrowUpRight size={14}/></a></div><div className="hero-caption"><span>PYTHON</span><i/><span>TYPESCRIPT</span><i/><span>SWIFT</span><span className="hero-caption-extra">/ {t(bi('DEL MODELO AL PRODUCTO', 'FROM MODEL TO PRODUCT'))}</span></div></motion.div>
    <motion.div className="forecast-desk" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduced ? 0 : .25, duration: reduced ? 0 : 1 }}><div className="desk-coordinates">P10 <span>/</span> P50 <span>/</span> P90 <span>—</span> {t(bi('SISTEMAS DE DECISIÓN', 'DECISION SYSTEMS'))}</div><div className="forecast-top"><span><i className="status-dot"/>{t(bi('EXPLORA LA INCERTIDUMBRE', 'EXPLORE UNCERTAINTY'))}</span>{!reduced && <button className="icon-button" onClick={() => setPaused(p => !p)} aria-label={paused ? t(bi('Reanudar animación', 'Resume animation')) : t(bi('Pausar animación', 'Pause animation'))}>{paused ? <Play size={14}/> : <Pause size={14}/>}</button>}</div><div className="chart-title">{t(bi('No es un punto.', 'Not a point.'))}<br/><span>{t(bi('Un espacio de posibilidades.', 'A possibility space.'))}</span></div><div className="canvas-wrap"><ForecastCanvas paused={paused} horizon={horizon} lang={lang}/></div><div className="forecast-legend"><span><i/> P50</span><span><i/> P10 – P90</span><span>{t(bi('SIMULACIÓN ILUSTRATIVA', 'ILLUSTRATIVE SIMULATION'))}</span></div><div className="horizon-control"><label htmlFor="horizon">{t(bi('Incertidumbre', 'Uncertainty'))}<span>{horizon < 35 ? t(bi('contenida', 'narrow')) : horizon > 65 ? t(bi('amplia', 'wide')) : t(bi('moderada', 'moderate'))}</span></label><input id="horizon" type="range" min="15" max="85" value={horizon} onChange={e => setHorizon(+e.target.value)}/></div><div className="chart-footnote" id="chart-help"><span>↗ {t(bi('Mueve el cursor o toca y arrastra. Teclado: flechas, Inicio y Fin.', 'Hover or touch and drag. Keyboard: arrows, Home and End.'))}</span></div></motion.div></section>
    <div className="proof-strip"><div><span className="proof-icon"><Layers3 size={18}/></span><p>{t(bi('Datos → modelos → producto', 'Data → models → product'))}<span>{t(bi('Ingeniería de extremo a extremo', 'End-to-end engineering'))}</span></p></div><div><b>429<span> / TESTS</span></b><p>{t(bi('Rigor que se ejecuta', 'Rigor you can run'))}<span>Forecast Engine</span></p></div><div><b>100%<span> / LOCAL</span></b><p>{t(bi('Privacidad por diseño', 'Privacy by design'))}<span>Frontera · iOS</span></p></div></div>
    <DeploymentFeature lang={lang}/>
    <section id="work" className="work-section section-space"><motion.div {...reveal} className="section-heading"><div><div className="eyebrow"><span className="section-index">01 /</span>{t(bi('TRABAJO SELECCIONADO', 'SELECTED WORK'))}</div><h2>{t(bi('Sistemas, no solo demos.', 'Systems, not just demos.'))}</h2></div><p>{t(bi('Problemas reales. Decisiones de ingeniería.\nY evidencia por encima de la narrativa.', 'Real problems. Engineering decisions.\nAnd evidence over narrative.'))}</p></motion.div><div className="work-toolbar"><div className="filters" aria-label={t(bi('Filtrar proyectos', 'Filter projects'))}>{workFilters.map(item => <button key={item.id} onClick={() => setFilter(item.id)} aria-pressed={filter === item.id} className={filter === item.id ? 'active' : ''}>{item.name[lang]}<span>{String(projects.filter(p => matchesFilter(p, item.id)).length).padStart(2, '0')}</span></button>)}</div><span className="toolbar-note"><span className="tiny-square"/>{t(bi('CADA SISTEMA, UNA HISTORIA', 'EVERY SYSTEM, A STORY'))}</span></div><div className="project-grid" key={filter}>{filtered.map(p => <ProjectCard project={p} lang={lang} key={p.id} open={() => setProject(p)}/>)}</div><p className="private-note"><LockKeyhole size={12}/>{t(bi('Código privado por ahora. Casos abiertos, decisiones transparentes. Visualizaciones conceptuales.', 'Private source for now. Open case studies, transparent decisions. Conceptual visualizations.'))}</p></section>
    <section id="approach" tabIndex={-1} className="approach-section section-space"><motion.div {...reveal} className="section-heading"><div><div className="eyebrow"><span className="section-index">02 /</span>{t(bi('CÓMO TRABAJO', 'HOW I WORK'))}</div><h2>{t(bi('El criterio también se construye.', 'Good judgment is engineered.'))}</h2></div><p>{t(bi('Cerca del problema. Dentro del sistema.\nResponsable de la entrega.', 'Close to the problem. Inside the system.\nAccountable for delivery.'))}</p></motion.div><div className="principles">{[{ n: '01', title: bi('Entender antes de modelar.', 'Understand before modeling.'), body: bi('El punto de partida no es un modelo. Es una decisión que alguien necesita tomar y las restricciones que la rodean.', 'The starting point is not a model. It is a decision someone needs to make and the constraints around it.'), tag: t(bi('GSSA 151 / FLUJOS REALES', 'GSSA 151 / REAL WORKFLOWS')) }, { n: '02', title: bi('Hacer visible la incertidumbre.', 'Make uncertainty visible.'), body: bi('Datos point-in-time, probabilidades calibradas y evaluación walk-forward. El futuro no se filtra al entrenamiento.', 'Point-in-time data, calibrated probabilities and walk-forward evaluation. The future does not leak into training.'), tag: t(bi('GRIDEDGE / SIN FUGAS DE DATOS', 'GRIDEDGE / ZERO LEAKAGE')) }, { n: '03', title: bi('Verificar, no impresionar.', 'Verify, don’t just impress.'), body: bi('Un LLM propone. El código verifica. Y si el modelo no supera al benchmark, ese es el resultado que se publica.', 'An LLM proposes. Code verifies. And if the model does not beat the benchmark, that is the result to report.'), tag: t(bi('ODDSLENS / EVALUACIÓN HONESTA', 'ODDSLENS / HONEST EVALUATION')) }, { n: '04', title: bi('Llegar hasta el producto.', 'Go all the way to product.'), body: bi('De la ingesta a la interfaz. Privacidad, despliegue y flujos de trabajo reales no son tareas para después.', 'From ingestion to interface. Privacy, deployment and real workflows are not afterthoughts.'), tag: t(bi('FRONTERA / PRIVACIDAD POR DISEÑO', 'FRONTERA / PRIVATE BY DESIGN')) }].map(item => <motion.article {...reveal} key={item.n}><span className="principle-number">{item.n}<ArrowUpRight size={16}/></span><h3>{item.title[lang]}</h3><p>{item.body[lang]}</p><span className="principle-tag">{item.tag}</span></motion.article>)}</div></section>
    <section className="stack-section"><span className="eyebrow">{t(bi('LAS HERRAMIENTAS CAMBIAN. EL RIGOR NO.', 'THE TOOLS CHANGE. THE RIGOR DOESN’T.'))}</span><div>{['Python', 'TypeScript', 'Swift', 'React / Next.js', 'FastAPI', 'DuckDB', 'LightGBM', 'Docker'].map(s => <span key={s}>{s}</span>)}</div></section>
    <section id="contact" tabIndex={-1} className="contact-section"><motion.div {...reveal}><div className="eyebrow"><span className="section-index">03 /</span>{t(bi('SIGUIENTE CONVERSACIÓN', 'THE NEXT CONVERSATION'))}</div><h2>{t(bi('¿Un problema real?', 'A real problem?'))}<br/><span>{t(bi('Construyamos la solución.', 'Let’s build the solution.'))}</span></h2><p>{t(bi('Datos complejos. Restricciones reales. Algo que merece llegar a producción.', 'Complex data. Real constraints. Something worth getting into production.'))}</p><div className="contact-actions"><a className="button-primary" href={EMAIL}><Mail size={17}/>{t(bi('Escríbeme', 'Email me'))}</a><a className="github-link" href={GITHUB} target="_blank" rel="noopener noreferrer"><Github size={17}/>GitHub<ArrowUpRight size={17}/></a></div><a className="contact-email" href={EMAIL}>amdelamorena@gmail.com</a></motion.div><span className="contact-mark" aria-hidden="true">am<span>.</span></span></section>
    </main><footer><a className="footer-name" href="#">Alejandro Muñoz de la Morena<span>Forward Deployed Engineer</span></a><span className="footer-note">{t(bi('HECHO CON CRITERIO. Y CON CÓDIGO.', 'BUILT WITH JUDGMENT. AND CODE.'))}</span><button onClick={() => setPalette(true)} className="footer-command"><Terminal size={13}/>{t(bi('Explora con', 'Explore with'))}<kbd>{shortcut}</kbd></button></footer></div>
    <AnimatePresence>{project && <CaseStudy key={project.id} project={project} lang={lang} onClose={() => setProject(null)}/>}</AnimatePresence>{palette && <Palette lang={lang} close={() => setPalette(false)} openProject={setProject} switchLang={toggleLang}/>}</MotionConfig>
}
