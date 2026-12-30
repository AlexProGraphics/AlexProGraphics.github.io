export type Lang = 'es' | 'en'
export type Bilingual = { es: string; en: string }
export const bi = (es: string, en: string): Bilingual => ({ es, en })
export type Project = {
  id: string; name: string; category: Bilingual; description: Bilingual;
  stack: string[]; metric: Bilingual; metricLabel: Bilingual; color: string;
  problem: Bilingual; architecture: Bilingual[]; decisions: Bilingual[];
  evidence: Bilingual[]; limitations: Bilingual[]; links?: { url: string; label: Bilingual }[];
  flagship?: { number: string; status: Bilingual };
  example?: { label: Bilingual; request: Bilingual; draft: Bilingual };
}
export const projects: Project[] = [
  {
    id: 'hermes', name: 'GSSA 151 + Hermes', color: 'lime',
    flagship: { number: '01', status: bi('Web desplegada', 'Web deployed') },
    category: bi('OPERACIONES · IA AGÉNTICA', 'OPERATIONS · AGENTIC AI'),
    description: bi('Una plataforma web para asignar equipos y un sistema multiagente, construido sobre Hermes Agent, para coordinar el trabajo diario de un grupo scout.', 'A web platform for team allocation and a multi-agent system, built on Hermes Agent, for coordinating a scout group’s daily work.'),
    stack: ['Hermes Agent', 'Next.js', 'Turso / libSQL', 'Python', 'Docker', 'WhatsApp', 'MCP', 'systemd', 'GitHub Actions'],
    metric: bi('Un motor abierto', 'An open-source engine'),
    metricLabel: bi('Hermes Agent de Nous Research; la integración de GSSA es privada.', 'Hermes Agent by Nous Research; the GSSA integration is private.'),
    problem: bi('La coordinación del grupo, el calendario y la preparación del consejo viven en flujos distintos. El reto era que los agentes ayudaran allí donde ya trabaja el equipo, sin publicar borradores ni compartir contexto privado con el grupo.', 'Group coordination, calendar events and council preparation live in different workflows. The challenge was to bring agents into the team’s existing tools without publishing drafts or sharing private context with the group.'),
    architecture: [
      bi('WhatsApp aporta la conversación y Cron programa recordatorios y borradores. La app web gestiona la asignación operativa y guarda sus datos en Turso / libSQL.', 'WhatsApp brings in conversations and Cron schedules reminders and drafts. The web app manages operational assignments and stores its data in Turso / libSQL.'),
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
      bi('La aplicación web de asignación está desplegada y la utiliza el equipo.', 'The team allocation web app is deployed and in use.'),
    ],
    limitations: [
      bi('El calendario oficial es de solo lectura. El modo de prueba no envía mensajes ni publica borradores.', 'The official calendar is read-only. Dry-run mode does not send messages or publish drafts.'),
      bi('Hermes Agent es abierto; la integración, el scoring y los datos de GSSA 151 son privados. La web puede requerir autenticación para funciones internas.', 'Hermes Agent is open source; the GSSA 151 integration, scoring and data are private. Internal web features may require authentication.'),
    ],
    example: {
      label: bi('Ejemplo ficticio · simulación sin envíos', 'Fictional example · dry run, no messages sent'),
      request: bi('Lina Robledo: «Prepara el orden del día del consejo para el 18 de octubre de 2032».', 'Lina Robledo: “Draft the council agenda for October 18, 2032.”'),
      draft: bi('Hermes: 1. Revisar el material de la excursión. 2. Acordar turnos. Borrador pendiente de revisión; no se ha enviado nada.', 'Hermes: 1. Review supplies for the outing. 2. Agree on shifts. Draft pending review; nothing was sent.'),
    },
    links: [
      { url: 'https://github.com/NousResearch/hermes-agent', label: bi('Hermes Agent · código abierto', 'Hermes Agent · open source') },
      { url: 'https://gssa151-web.vercel.app/', label: bi('Web GSSA 151', 'GSSA 151 web app') },
    ],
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
    limitations: [bi('El backtest evalúa datos históricos del MIBEL; no demuestra rendimiento futuro. El repositorio es privado y no hay demo pública.', 'The backtest evaluates historical MIBEL data; it does not establish future performance. The repository is private and there is no public demo.')],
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
    limitations: [bi('El registro permite comprobar integridad y trazabilidad, no garantiza el acierto de las predicciones. Las cifras de pruebas y cobertura son de una revisión, no mediciones en vivo.', 'The ledger verifies integrity and provenance, not forecast accuracy. Test and coverage figures are from a review, not live measurements.')],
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
    limitations: [bi('La evaluación cubre 696 partidos de LaLiga; el ensemble no supera a Pinnacle en esa muestra. Una anomalía no demuestra una ventaja de apuesta.', 'The evaluation covers 696 LaLiga matches; the ensemble does not beat Pinnacle on that sample. An anomaly is not proof of a betting edge.')],
  },
  {
    id: 'frontera', name: 'Frontera', color: 'orange',
    flagship: { number: '02', status: bi('En desarrollo', 'In development') },
    category: bi('iOS · PRIVACIDAD POR DISEÑO', 'iOS · PRIVATE BY DESIGN'),
    description: bi('App nativa para iOS 17+ que analiza sueño, carga y recuperación con HealthKit, sin que los datos salgan del dispositivo.', 'A native iOS 17+ app that uses HealthKit to analyze sleep, load and recovery without sending data off the device.'),
    stack: ['Swift 5.10', 'SwiftUI', 'HealthKit', 'SwiftData', 'WidgetKit'],
    metric: bi('100% local', '100% local'), metricLabel: bi('Biometría sin salir del dispositivo', 'Biometrics stay on your device'),
    problem: bi('Dar sentido a sueño, carga y recuperación sin convertir información de salud sensible en datos de un servidor.', 'Make sleep, load and recovery understandable without turning sensitive health information into server data.'),
    architecture: [bi('HealthKit → datos en el dispositivo', 'HealthKit → on-device data'), bi('5 paquetes SPM → motores sin I/O', '5 SPM packages → I/O-free engines'), bi('SwiftData → persistencia local', 'SwiftData → local persistence'), bi('SwiftUI + WidgetKit → iOS 17+', 'SwiftUI + WidgetKit → iOS 17+')],
    decisions: [bi('Procesamiento 100 % local como restricción arquitectónica, no como añadido posterior.', '100% local processing as an architectural constraint, not an afterthought.'), bi('Motores analíticos puros separados del I/O para poder probarlos de forma aislada.', 'Pure analytical engines separated from I/O for isolated testing.'), bi('HRV con ln(RMSSD) y z-scores; interfaz en español e inglés.', 'HRV using ln(RMSSD) and z-scores; Spanish and English interface.')],
    evidence: [bi('82 tests y arquitectura modular en 5 paquetes Swift.', '82 tests and modular architecture across 5 Swift packages.'), bi('Producto iOS en desarrollo; no se afirma disponibilidad en App Store.', 'iOS product in development; no App Store availability is claimed.'), bi('Sitio público de soporte y privacidad. Código privado.', 'Public support and privacy website. Private source code.')],
    limitations: [bi('Requiere iOS 17+ y acceso autorizado a los datos pertinentes de HealthKit. La app está en desarrollo; el sitio enlazado es de soporte y privacidad, no una descarga.', 'Requires iOS 17+ and permission to read the relevant HealthKit data. The app is in development; the linked site is for support and privacy, not a download.')],
    links: [{ url: 'https://alexprographics.github.io/frontera-web/', label: bi('Soporte y privacidad', 'Support & privacy') }],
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
    limitations: [bi('La ingesta está sujeta a robots.txt y Crawl-delay cuando se define. La CLI vive en hq; no hay repositorio público independiente.', 'Ingestion is subject to robots.txt and any declared Crawl-delay. The CLI lives inside hq; there is no standalone public repository.')],
  },
]
