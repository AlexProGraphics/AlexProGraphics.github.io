export type Lang = 'es' | 'en'
export type Bilingual = { es: string; en: string }
export const bi = (es: string, en: string): Bilingual => ({ es, en })

export const deploymentProfile = {
  headline: 'AI Deployment Strategist',
  roles: 'Forward Deployed Engineer (FDE) · Applied AI',
  impacts: [
    {
      title: bi('De 200 a 35.000+ ingenieros', 'From 200 to 35,000+ engineers'),
      detail: bi('Despliegue en producción de agentes de programación (Devin y Windsurf) en 20 entidades de un banco global.', 'Production rollout of coding agents (Devin and Windsurf) across 20 entities at a global bank.'),
    },
    {
      title: bi('Estándar global de AI-SDLC', 'Global AI-SDLC Standard'),
      detail: bi('Contribución al estándar para integrar la IA de forma nativa en CI/CD en todas las fases del ciclo de desarrollo.', 'Contributed to the standard for embedding AI natively in CI/CD at every phase of the software development lifecycle.'),
    },
    {
      title: bi('Plataforma de IA agéntica de 40 M€', 'EUR 40M agentic AI platform'),
      detail: bi('Plataforma empresarial en producción con marcos de medición del valor.', 'Enterprise platform in production with value-measurement frameworks.'),
    },
    {
      title: bi('Agentes LLM en el sector energético', 'LLM agents in the energy sector'),
      detail: bi('Agentes en producción para búsqueda documental, automatización de aprobaciones y extracción de información en una empresa de servicios energéticos.', 'Agents in production at an energy utility for document search, approval automation and information extraction.'),
    },
  ],
  skills: bi('Integración en producción, gobernanza, evaluación y KPIs, adopción ejecutiva e IA soberana con modelos de pesos abiertos.', 'Production integration, governance, evaluation and KPIs, executive adoption, and sovereign AI with open-weight models.'),
  education: [
    bi('Ingeniería de Telecomunicación · UPM', 'Telecommunications Engineering · UPM'),
    bi('Máster en Tech Strategy, AI & Cloud · ISDI Business School', 'Master in Tech Strategy, AI & Cloud · ISDI Business School'),
  ],
  kit: {
    name: 'mistral-banking-sdlc-kit',
    stack: 'Mistral Vibe 2.0 + Devstral Small 2 + MCP',
    status: bi('Próximamente', 'Coming soon'),
  },
}

export type Project = {
  id: string; name: string; category: Bilingual; description: Bilingual;
  stack: string[]; metric: Bilingual; metricLabel: Bilingual; color: string;
  problem: Bilingual; architecture: Bilingual[]; decisions: Bilingual[];
  evidence: Bilingual[]; link?: string; linkLabel?: Bilingual
}
export const projects: Project[] = [
  {
    id: 'hermes', name: 'Hermes · GSSA 151', color: 'lime',
    category: bi('01 / PROYECTO DESTACADO · IA AGÉNTICA', '01 / FLAGSHIP PROJECT · AGENTIC AI'),
    description: bi('Un sistema multiagente de extremo a extremo para el trabajo diario de una organización scout, construido sobre Hermes Agent de código abierto.', 'An end-to-end multi-agent system for the daily work of a scouting organization, built on the open-source Hermes Agent.'),
    stack: ['Hermes Agent', 'Python', 'Docker', 'WhatsApp', 'MCP', 'systemd', 'GitHub Actions'],
    metric: bi('Un motor abierto', 'An open-source engine'),
    metricLabel: bi('Hermes Agent de Nous Research; la integración de GSSA es privada.', 'Hermes Agent by Nous Research; the GSSA integration is private.'),
    problem: bi('La coordinación del grupo, el calendario y la preparación del consejo viven en flujos distintos. El reto era que los agentes ayudaran allí donde ya trabaja el equipo, sin publicar borradores ni compartir contexto privado con el grupo.', 'Group coordination, calendar events and council preparation live in different workflows. The challenge was to bring agents into the team’s existing tools without publishing drafts or sharing private context with the group.'),
    architecture: [
      bi('WhatsApp aporta la conversación. Las tareas programadas generan recordatorios y preparan borradores sin esperar una petición manual.', 'WhatsApp brings in conversations. Scheduled jobs generate reminders and prepare drafts without waiting for a manual request.'),
      bi('Hermes separa las tareas por perfil y skill. Un especialista prepara el orden del día del consejo con un contrato común de validación y modo de prueba sin envíos.', 'Hermes separates tasks by profile and skill. A specialist prepares the council agenda under a shared validation contract with a dry-run mode that sends nothing.'),
      bi('El calendario oficial se consulta en modo de solo lectura; conectores MCP y scripts de Python amplían las herramientas disponibles.', 'The official calendar is read-only; MCP connectors and Python scripts extend the available tools.'),
      bi('El motor se ejecuta en un contenedor en un VPS, con servicios systemd de apoyo y configuración versionada por separado.', 'The engine runs in a container on a VPS, with supporting systemd services and separately versioned configuration.'),
    ],
    decisions: [
      bi('Separar las notas privadas de los hechos aprobados para compartir en WhatsApp.', 'Keep private notes separate from facts approved for sharing in WhatsApp.'),
      bi('Preparar el orden del día como borrador y validarlo antes de compartirlo.', 'Prepare the council agenda as a draft and validate it before sharing.'),
      bi('Mantener credenciales, historiales y estado de los agentes fuera del repositorio.', 'Keep credentials, histories and agent state out of the repository.'),
    ],
    evidence: [
      bi('GitHub Actions ejecuta pruebas de Python sin red ni envíos, y revisa el árbol y los secretos. No despliega en el VPS.', 'GitHub Actions runs Python tests without network access or outbound messages, and checks the tree and scans for secrets. It does not deploy to the VPS.'),
      bi('178 pruebas en la revisión local (3 omitidas), con cobertura de alcance de grupo, guardrails y flujos programados.', '178 tests in the local review (3 skipped), covering group scope, guardrails and scheduled workflows.'),
    ],
    link: 'https://github.com/NousResearch/hermes-agent',
    linkLabel: bi('Hermes Agent · código abierto', 'Hermes Agent · open source'),
  },
  {
    id: 'gridedge', name: 'GridEdge', color: 'lime',
    category: bi('ENERGÍA · SISTEMA CUANTITATIVO', 'ENERGY · QUANTITATIVE SYSTEM'),
    description: bi('Una mesa de decisión para la incertidumbre del mercado eléctrico ibérico.', 'A decision desk for uncertainty in the Iberian power market.'),
    stack: ['Python', 'DuckDB', 'LightGBM', 'FastAPI', 'Next.js', 'Docker'],
    metric: bi('Point-in-time', 'Point-in-time'), metricLabel: bi('Diseñado sin fugas de datos', 'Zero-leakage by design'),
    problem: bi('Convertir datos del mercado MIBEL en decisiones contrastables sin confundir una buena explicación con una buena estrategia.', 'Turn MIBEL market data into testable decisions without mistaking a good explanation for a good strategy.'),
    architecture: [bi('Ingesta point-in-time → DuckDB', 'Point-in-time ingestion → DuckDB'), bi('LightGBM → distribuciones y anomalías', 'LightGBM → distributions & anomalies'), bi('Backtesting walk-forward → FastAPI', 'Walk-forward backtesting → FastAPI'), bi('Next.js 16 + Recharts → mesa de decisión', 'Next.js 16 + Recharts → decision desk')],
    decisions: [bi('Respetar qué información estaba disponible en cada instante; evitar mirar al futuro en entrenamiento y evaluación.', 'Respect the information available at each point in time; prevent future data leaking into training and evaluation.'), bi('El LLM propone. El backtest verifica. La narrativa nunca sustituye a la evaluación determinista.', 'The LLM proposes. The backtest verifies. Narrative never replaces deterministic evaluation.'), bi('Docker para reproducibilidad de extremo a extremo, sin depender de una demo alojada.', 'Docker for end-to-end reproducibility, without relying on a hosted demo.')],
    evidence: [bi('Desarrollo estructurado en 7 fases.', 'Development structured in 7 phases.'), bi('CI con umbral mínimo de cobertura del 80 %. No es una cifra de cobertura medida.', 'CI enforces an 80% minimum coverage threshold. This is not a measured coverage figure.'), bi('Licencia MIT. Repositorio privado por ahora; no hay demo pública.', 'MIT license. Repository currently private; no public demo.')],
  },
  {
    id: 'forecast', name: 'Forecast Engine', color: 'violet',
    category: bi('ML · EVALUACIÓN AUDITABLE', 'ML · AUDITABLE EVALUATION'),
    description: bi('Predicciones que no solo se calculan. Se calibran, se registran y se auditan.', 'Predictions that are not just computed. Calibrated, recorded and audited.'),
    stack: ['Python', 'Polars', 'DuckDB', 'LightGBM', 'MAPIE', 'SQLite'],
    metric: bi('429', '429'), metricLabel: bi('Tests · 57 contra fugas de datos', 'Tests · 57 against data leakage'),
    problem: bi('Construir un motor probabilístico donde cada predicción conserve su procedencia y cada evaluación pueda ser revisada, incluidas las de un LLM.', 'Build a probabilistic engine where every prediction retains its provenance and every evaluation can be audited, including those of an LLM.'),
    architecture: [bi('7 ingestas → Polars / DuckDB', '7 ingestors → Polars / DuckDB'), bi('LightGBM + StatsForecast + MAPIE', 'LightGBM + StatsForecast + MAPIE'), bi('Venn-Abers / Platt → calibración', 'Venn-Abers / Platt → calibration'), bi('SQLite append-only → SHA-256 + Merkle', 'Append-only SQLite → SHA-256 + Merkle')],
    decisions: [bi('Ledger append-only con hashes y raíces Merkle para comprobar integridad y trazabilidad.', 'Append-only ledger with hashes and Merkle roots to verify integrity and traceability.'), bi('Pipeline LLM inspirado en Tetlock con guarda de cutoff: evaluar solo con la información admisible.', 'Tetlock-inspired LLM pipeline with a cutoff guard: evaluate only with admissible information.'), bi('Separar calidad de probabilidad y acierto puntual mediante calibración Venn-Abers y Platt.', 'Separate probability quality from point accuracy using Venn-Abers and Platt calibration.')],
    evidence: [bi('429 tests, incluidos 57 anti-leakage; cobertura registrada: 81,7 %.', '429 tests, including 57 anti-leakage tests; recorded coverage: 81.7%.'), bi('7 ingestas, entre ellas 40.000 registros de PLACSP, la Plataforma de Contratación del Sector Público de España.', '7 ingestors, including 40,000 records from PLACSP, Spain’s public procurement platform.'), bi('Repositorio privado. Las cifras corresponden a la revisión del proyecto, no a un contador en vivo.', 'Private repository. Figures are from the project review, not a live counter.')],
  },
  {
    id: 'oddslens', name: 'OddsLens', color: 'blue',
    category: bi('ANALÍTICA · INTEGRIDAD DE MERCADO', 'ANALYTICS · MARKET INTEGRITY'),
    description: bi('696 partidos de LaLiga. Log-loss: 0,9765 frente a 0,9498 de Pinnacle. El modelo no supera al mercado.', '696 LaLiga matches. Log-loss: 0.9765 vs Pinnacle’s 0.9498. The model does not beat the market.'),
    stack: ['Python', 'scikit-learn', 'PostgreSQL', 'FastAPI', 'Next.js'],
    metric: bi('696', '696'), metricLabel: bi('Partidos de LaLiga evaluados', 'LaLiga matches evaluated'),
    problem: bi('Analizar eficiencia e integridad del mercado de cuotas sin presentar señales de anomalía como oportunidades de rentabilidad.', 'Analyze odds-market efficiency and integrity without presenting anomaly signals as profitable opportunities.'),
    architecture: [bi('Datos de cuotas → PostgreSQL / SQLAlchemy 2', 'Odds data → PostgreSQL / SQLAlchemy 2'), bi('scikit-learn → ensemble probabilístico', 'scikit-learn → probabilistic ensemble'), bi('Backtest con benchmark Pinnacle', 'Backtest against Pinnacle benchmark'), bi('FastAPI → dashboard Next.js 16', 'FastAPI → Next.js 16 dashboard')],
    decisions: [bi('Publicar el resultado negativo: el ensemble no supera al benchmark de Pinnacle en la muestra evaluada.', 'Report the negative result: the ensemble does not outperform the Pinnacle benchmark on the evaluated sample.'), bi('Separar el análisis de integridad del análisis de oportunidad. Una anomalía no es una ventaja.', 'Separate integrity analysis from opportunity analysis. An anomaly is not an edge.'), bi('Evaluación con log-loss y yield, sin seleccionar solo las métricas favorables.', 'Evaluate log-loss and yield, without cherry-picking favorable metrics.')],
    evidence: [bi('696 partidos de LaLiga. Log-loss: ensemble 0,9765; Pinnacle 0,9498 (menor es mejor).', '696 LaLiga matches. Log-loss: ensemble 0.9765; Pinnacle 0.9498 (lower is better).'), bi('Yield del ensemble: −22,73 %. Es un resultado negativo, no una promesa de rendimiento.', 'Ensemble yield: −22.73%. A negative result, not a performance promise.'), bi('Umbral de cobertura en CI ≥80 %. Repositorio privado, sin demo pública.', 'CI coverage threshold ≥80%. Private repository, no public demo.')],
  },
  {
    id: 'frontera', name: 'Frontera', color: 'orange',
    category: bi('iOS · PRIVACIDAD POR DISEÑO', 'iOS · PRIVATE BY DESIGN'),
    description: bi('Tu cuerpo produce los datos. Tu dispositivo se queda con ellos.', 'Your body makes the data. Your device keeps it.'),
    stack: ['Swift', 'SwiftUI', 'SwiftData', 'HealthKit', 'WidgetKit'],
    metric: bi('100% local', '100% local'), metricLabel: bi('Biometría sin salir del dispositivo', 'Biometrics stay on your device'),
    problem: bi('Dar sentido a sueño, carga y recuperación sin convertir información de salud sensible en datos de un servidor.', 'Make sleep, load and recovery understandable without turning sensitive health information into server data.'),
    architecture: [bi('HealthKit → datos en el dispositivo', 'HealthKit → on-device data'), bi('5 paquetes SPM → motores sin I/O', '5 SPM packages → I/O-free engines'), bi('SwiftData → persistencia local', 'SwiftData → local persistence'), bi('SwiftUI + WidgetKit → iOS 17+', 'SwiftUI + WidgetKit → iOS 17+')],
    decisions: [bi('Procesamiento 100 % local como restricción arquitectónica, no como añadido posterior.', '100% local processing as an architectural constraint, not an afterthought.'), bi('Motores analíticos puros separados del I/O para poder probarlos de forma aislada.', 'Pure analytical engines separated from I/O for isolated testing.'), bi('HRV con ln(RMSSD) y z-scores; interfaz en español e inglés.', 'HRV using ln(RMSSD) and z-scores; Spanish and English interface.')],
    evidence: [bi('82 tests y arquitectura modular en 5 paquetes Swift.', '82 tests and modular architecture across 5 Swift packages.'), bi('Producto iOS en desarrollo; no se afirma disponibilidad en App Store.', 'iOS product in development; no App Store availability is claimed.'), bi('Sitio público de soporte y privacidad. Código privado.', 'Public support and privacy website. Private source code.')],
    link: 'https://alexprographics.github.io/frontera-web/', linkLabel: bi('Soporte y privacidad', 'Support & privacy'),
  },
  {
    id: 'gssa', name: 'GSSA 151', color: 'cyan',
    category: bi('PRODUCTO WEB · USUARIOS REALES', 'WEB PRODUCT · REAL USERS'),
    description: bi('De una necesidad del equipo a una herramienta que el equipo utiliza.', 'From a team’s real need to a tool the team actually uses.'),
    stack: ['Next.js', 'React', 'TypeScript', 'Turso', 'Tailwind CSS'],
    metric: bi('En producción', 'In production'), metricLabel: bi('Asignación operativa de equipos', 'Operational team allocation'),
    problem: bi('Ayudar a asignar responsables a unidades de un grupo scout con un flujo claro para usuarios no técnicos y criterios confidenciales.', 'Help allocate leaders to scout-group units with a clear non-technical workflow and confidential criteria.'),
    architecture: [bi('Next.js 16 / React 19 → interfaz', 'Next.js 16 / React 19 → interface'), bi('scrypt + cookies httpOnly → autenticación', 'scrypt + httpOnly cookies → authentication'), bi('Turso / libSQL → persistencia', 'Turso / libSQL → persistence'), bi('ExcelJS + WhatsApp → exportación', 'ExcelJS + WhatsApp → export')],
    decisions: [bi('Mantener el scoring confidencial aislado del cliente y el repositorio privado.', 'Keep confidential scoring isolated from the client and the repository private.'), bi('Entregar exportaciones de Excel y WhatsApp que encajen con el trabajo real del equipo.', 'Ship Excel and WhatsApp exports that fit the team’s actual workflow.'), bi('Autenticación con scrypt y cookies httpOnly. No exponer datos de usuarios en este portfolio.', 'Authentication with scrypt and httpOnly cookies. No user data is exposed in this portfolio.')],
    evidence: [bi('Aplicación desplegada y utilizada por usuarios reales.', 'Deployed application used by real users.'), bi('No se publican cifras de usuarios ni datos internos.', 'No user counts or internal data are published.'), bi('El acceso a funciones internas puede requerir autenticación.', 'Access to internal features may require authentication.')],
    link: 'https://gssa151-web.vercel.app/', linkLabel: bi('Visitar producto', 'Visit product'),
  },
  {
    id: 'webx', name: 'webx', color: 'lime',
    category: bi('HERRAMIENTA CLI · DATOS PARA IA', 'CLI TOOL · DATA FOR AI'),
    description: bi('De la web a contexto útil. Sin perder el respeto por el origen.', 'From the web to useful context. Without losing respect for the source.'),
    stack: ['Python 3.13', 'SQLite FTS5', 'Playwright'],
    metric: bi('MD + JSON + FTS5', 'MD + JSON + FTS5'), metricLabel: bi('Una ingesta, tres salidas útiles', 'One ingestion, three useful outputs'),
    problem: bi('Preparar contenido web para flujos de trabajo con LLMs, con trazabilidad y formatos utilizables sin costes de servicios externos.', 'Prepare web content for LLM workflows with traceability and usable formats without external service costs.'),
    architecture: [bi('URL → robots.txt / Crawl-delay', 'URL → robots.txt / Crawl-delay'), bi('Extracción → Markdown + JSON', 'Extraction → Markdown + JSON'), bi('SQLite FTS5 → búsqueda local', 'SQLite FTS5 → local search'), bi('Playwright → renderizado opcional', 'Playwright → optional rendering')],
    decisions: [bi('Respetar robots.txt y Crawl-delay como parte del contrato de ingesta.', 'Respect robots.txt and Crawl-delay as part of the ingestion contract.'), bi('Salidas legibles por personas y máquinas, con búsqueda de texto completo local.', 'Human- and machine-readable outputs with local full-text search.'), bi('Herramienta incluida en hq; no presentar un repositorio público independiente que todavía no existe.', 'A tool within hq; do not present a standalone public repository that does not yet exist.')],
    evidence: [bi('CLI con tests, benchmarks y CI en el proyecto original.', 'CLI with tests, benchmarks and CI in the original project.'), bi('Código privado dentro de hq. Sin cifras de rendimiento no verificadas.', 'Private code within hq. No unverified performance figures.')],
  },
]
