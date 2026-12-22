import { useEffect, useState } from "react";
import { projects } from "./data";
import type { Lang, Project } from "./data";
type Props = { lang: Lang };
const order = ["gridedge", "forecast", "webx", "gssa", "oddslens", "frontera"];
const titles: Record<string, [string, string]> = {
  gridedge: [
    "Una buena historia no es una buena estrategia.",
    "A good story is not a good strategy.",
  ],
  forecast: [
    "Predecir. Registrar. Poder demostrarlo.",
    "Predict. Record. Prove it.",
  ],
  webx: [
    "La web, lista para pensar con ella.",
    "The web, ready to think with.",
  ],
  gssa: [
    "El software termina en las manos del equipo.",
    "Software ends up in the team’s hands.",
  ],
  oddslens: [
    "El modelo no superó al mercado. Lo publiqué igual.",
    "The model did not beat the market. I reported it anyway.",
  ],
  frontera: [
    "Lo más personal no necesita una nube.",
    "The most personal data needs no cloud.",
  ],
};
function Details({ project: p, lang }: { project: Project; lang: Lang }) {
  const t = (es: string, en: string) => (lang === "es" ? es : en);
  return (
    <details className="case-details">
      <summary>
        {t("Leer el caso completo", "Read the full case")}
        <span aria-hidden="true">↗</span>
      </summary>
      <div className="case-body">
        <div className="case-intro">
          <p className="eyebrow">{t("El problema", "The problem")}</p>
          <p>{p.problem[lang]}</p>
        </div>
        <section>
          <h4>{t("Arquitectura", "Architecture")}</h4>
          <ol className="architecture">
            {p.architecture.map((a, i) => (
              <li key={i}>
                <span>0{i + 1}</span>
                {a[lang]}
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h4>{t("Decisiones y límites", "Decisions & limits")}</h4>
          {p.decisions.map((d, i) => (
            <p key={i} className="decision">
              <span aria-hidden="true">↳</span>
              {d[lang]}
            </p>
          ))}
        </section>
        <section className="evidence">
          <h4>{t("Fuentes y evidencia", "Sources & evidence")}</h4>
          {p.evidence.map((e, i) => (
            <p key={i}>{e[lang]}</p>
          ))}
          <p className="source-note">
            {t(
              "Cifras de la revisión del proyecto, no contadores en vivo ni auditoría nueva.",
              "Figures from the project review, not live counters or a new audit.",
            )}
          </p>
        </section>
        <p className="stack">{p.stack.join(" / ")}</p>
        <div className="case-links">
          <span>
            {p.id === "hermes"
              ? t(
                  "Integración privada · motor abierto de Nous Research",
                  "Private integration · open engine by Nous Research",
                )
              : t("Código privado", "Private source")}
          </span>
          {p.link && (
            <a href={p.link} target="_blank" rel="noreferrer">
              {p.linkLabel?.[lang]} ↗
            </a>
          )}
        </div>
      </div>
    </details>
  );
}
function Proof({ lang }: Props) {
  const [stage, setStage] = useState(0),
    [enhanced, setEnhanced] = useState(false),
    [reading, setReading] = useState(false);
  useEffect(() => {
    setEnhanced(true);
  }, []);
  const t = (es: string, en: string) => (lang === "es" ? es : en);
  const labels = [
    t("Propuesta", "Proposal"),
    t("Corrección", "Correction"),
    t("Verificación", "Verification"),
  ];
  return (
    <div className="proof" data-enhanced={enhanced} id="prueba-hermes">
      <div className="proof-head">
        <span>{t("Prueba de imprenta", "Printer’s proof")}</span>
        <span>H—01</span>
      </div>
      <p className="proof-rule">
        {t(
          "El código retira lo privado y conserva el motivo.",
          "Code removes private content and keeps the reason.",
        )}
      </p>
      <div
        className="proof-controls"
        role="group"
        aria-label={t("Versiones de la agenda", "Agenda versions")}
      >
        {labels.map((label, i) => (
          <button
            key={label}
            aria-pressed={!reading && stage === i}
            onClick={() => {
              setStage(i);
              setReading(false);
            }}
          >
            <span>0{i + 1}</span>
            {label}
          </button>
        ))}
      </div>
      <div className="proof-reading-links">
        <button
          onClick={() => setReading(!reading)}
          aria-expanded={reading}
          aria-controls="proof-versions"
        >
          {reading
            ? t(
                "Volver a la prueba interactiva",
                "Return to the interactive proof",
              )
            : t("Leer las tres versiones", "Read all three versions")}
        </button>
        <a href="#caso-hermes">{t("Ir al caso", "Go to case")} ↗</a>
      </div>
      <div className="proof-paper" id="proof-versions">
        {[0, 1, 2].map((i) => (
          <section
            key={i}
            className={`proof-version version-${i}`}
            hidden={enhanced && !reading && stage !== i}
            aria-label={labels[i]}
          >
            <div className="proof-meta">
              <span>
                {labels[i]} · {t("ejemplo ficticio", "fictional example")}
              </span>
              <span>0{i + 1} / 03</span>
            </div>
            <h3>
              {i === 0
                ? t("Orden del día.", "The agenda.")
                : i === 1
                  ? t("En corrección.", "In correction.")
                  : t("Agenda válida.", "Valid agenda.")}
            </h3>
            <p className="agenda-line">
              <span>01</span>
              {t(
                "Revisar el calendario del trimestre.",
                "Review the term calendar.",
              )}
            </p>
            <p className="agenda-line">
              <span>02</span>
              {t(
                "Preparar la próxima actividad.",
                "Prepare the next activity.",
              )}
            </p>
            {i < 2 ? (
              <div className={`private-line ${i === 1 ? "corrected" : ""}`}>
                <p>
                  <span>03</span>
                  {i === 1 ? (
                    <del>
                      {t(
                        "Añadir la nota interna al mensaje del grupo.",
                        "Add the internal note to the group message.",
                      )}
                    </del>
                  ) : (
                    t(
                      "Añadir la nota interna al mensaje del grupo.",
                      "Add the internal note to the group message.",
                    )
                  )}
                </p>
                {i === 1 && (
                  <aside>
                    <b>↳ {t("No publicable.", "Not for publication.")}</b>{" "}
                    {t(
                      "El contexto privado no pertenece al canal compartido. El código lo excluye del borrador.",
                      "Private context does not belong in a shared channel. Code excludes it from the draft.",
                    )}
                  </aside>
                )}
              </div>
            ) : (
              <div className="approved-mark">
                <span aria-hidden="true">✓</span>
                <div>
                  {t("Borrador válido.", "Valid draft.")}
                  <small>{t("Nada enviado.", "Nothing sent.")}</small>
                </div>
              </div>
            )}
            {i === 2 ? (
              <aside className="retained-receipt">
                <span>03</span>
                <div>
                  <strong>{t("Motivo conservado", "Reason retained")}</strong>
                  <p>
                    {t(
                      "Nota privada excluida del canal compartido.",
                      "Private note excluded from the shared channel.",
                    )}
                  </p>
                  <small>
                    {t(
                      "Rastro de revisión. No forma parte de la agenda.",
                      "Review trace. Not part of the agenda.",
                    )}
                  </small>
                </div>
              </aside>
            ) : (
              <div className="proof-verdict">
                {i === 0
                  ? t(
                      "Propuesto por el modelo ≠ listo para enviar.",
                      "Proposed by a model ≠ ready to send.",
                    )
                  : t(
                      "Regla: las notas privadas no salen del ámbito privado.",
                      "Rule: private notes stay within their private scope.",
                    )}
              </div>
            )}
          </section>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {enhanced
          ? reading
            ? t("Las tres versiones", "All three versions")
            : labels[stage]
          : ""}
      </p>
      <div className="proof-foot">
        <span>
          {t(
            "Demo guionizada · datos ficticios · sin IA en vivo · sin envíos",
            "Scripted demo · fictional data · no live AI · nothing sent",
          )}
        </span>
        <span aria-hidden="true">✳</span>
      </div>
    </div>
  );
}
function CaseFigure({ id, lang }: { id: string; lang: Lang }) {
  const t = (es: string, en: string) => (lang === "es" ? es : en);
  if (id === "forecast")
    return (
      <div className="case-figure forecast-figure">
        <span className="huge-number">
          429<span>↗</span>
        </span>
        <p>
          {t("tests de ingeniería", "engineering tests")}
          <br />
          <small>
            {t(
              "57 antifugas · 81,7 % cobertura",
              "57 anti-leakage · 81.7% coverage",
            )}
          </small>
        </p>
        <span className="figure-note">
          {t(
            "Revisión del proyecto. No mide precisión predictiva.",
            "Project review. Not a prediction accuracy score.",
          )}
        </span>
      </div>
    );
  if (id === "webx")
    return (
      <div className="case-figure webx-figure">
        <span className="web-source">www.</span>
        <span className="web-arrow">↘</span>
        <div>
          <span>.md</span>
          <span>.json</span>
          <span>FTS5</span>
        </div>
        <p>
          {t(
            "La procedencia viaja con el contexto.",
            "Provenance travels with context.",
          )}
        </p>
      </div>
    );
  return (
    <div className="case-figure grid-figure">
      <div className="time-line">
        <span>{t("Lo conocido", "Known then")}</span>
        <b>{t("Corte temporal", "Time cutoff")}</b>
        <span>{t("El futuro", "The future")}</span>
      </div>
      <svg
        viewBox="0 0 600 200"
        role="img"
        aria-label={t(
          "Ilustración conceptual de evaluación temporal, no datos de mercado",
          "Conceptual time-based evaluation, not market data",
        )}
      >
        <defs>
          <pattern
            id="hatch"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 8L8 0" stroke="currentColor" strokeWidth=".4" />
          </pattern>
        </defs>
        <path d="M300 0H600V200H300Z" fill="url(#hatch)" opacity=".5" />
        <path
          d="M0 150L40 144L80 170L120 90L160 114L200 54L240 70L280 42L300 60"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M300 0V200" stroke="currentColor" strokeDasharray="4 5" />
        <path
          d="M300 60Q420 120 600 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="4 5"
        />
      </svg>
      <p>
        {t(
          "El LLM propone. El backtest verifica.",
          "The LLM proposes. The backtest verifies.",
        )}
      </p>
      <small>
        {t(
          "Esquema conceptual · no datos reales ni rentabilidad",
          "Conceptual diagram · not real data or returns",
        )}
      </small>
    </div>
  );
}
export default function App({ lang }: Props) {
  const t = (es: string, en: string) => (lang === "es" ? es : en);
  const hermes = projects.find((p) => p.id === "hermes")!;
  return (
    <>
      <a className="skip" href="#contenido">
        {t("Saltar al contenido", "Skip to content")}
      </a>
      <header className="masthead">
        <a
          href="#"
          className="wordmark"
          aria-label={t("Alejandro, inicio", "Alejandro, home")}
        >
          a<span>m.</span>
        </a>
        <span className="masthead-name">
          Alejandro Muñoz
          <br />
          de la Morena
        </span>
        <nav aria-label={t("Navegación principal", "Main navigation")}>
          <a href="#casos">{t("Trabajo", "Work")}</a>
          <a href="#proceso">{t("Proceso", "Process")}</a>
          <a href="#contacto">{t("Contactar", "Contact")} ↗</a>
        </nav>
        <div className="language" aria-label={t("Idioma", "Language")}>
          <a
            href="./index.html"
            lang="es"
            aria-current={lang === "es" ? "page" : undefined}
          >
            ES
          </a>
          <span>/</span>
          <a
            href="./en.html"
            lang="en"
            aria-current={lang === "en" ? "page" : undefined}
          >
            EN
          </a>
        </div>
      </header>
      <main id="contenido">
        <section className="hero" aria-labelledby="hero-title">
          <div className="issue-line">
            <span>Forward Deployed Engineer</span>
            <span>
              {t(
                "Sistemas con IA para flujos reales",
                "AI systems for real workflows",
              )}
            </span>
            <span>{t("Edición B / 2026", "Edition B / 2026")}</span>
          </div>
          <div className="hero-composition">
            <h1 id="hero-title">
              {t("La IA propone.", "AI proposes.")}
              <br />
              {t("El código", "Code")}
              <br />
              <em>{t("verifica.", "verifies.")}</em>
              <span className="hero-asterisk" aria-hidden="true">
                ✳
              </span>
            </h1>
            <aside className="hero-note">
              <span className="note-number">01 — 07</span>
              <p>
                {t(
                  "Construyo sistemas con IA. No solo respuestas.",
                  "I build AI systems. Not just answers.",
                )}
              </p>
              <span className="red-rule" />
              <p className="note-body">
                {t(
                  "Agentes que usan herramientas. Software en producción. Evidencia que se puede revisar.",
                  "Agents that use tools. Software in production. Evidence you can inspect.",
                )}
              </p>
              <a className="text-link" href="#prueba-hermes">
                {t("Ver Hermes en acción", "See Hermes in action")}
                <span>↘</span>
              </a>
              <a className="hero-index-link" href="#indice-casos" onClick={() => { const index = document.getElementById("indice-casos"); if (index instanceof HTMLDetailsElement) index.open = true; }}>
                {t("Ver los 7 casos", "View all 7 cases")}
                <span>↘</span>
              </a>
            </aside>
          </div>
          <div className="hero-bottom">
            <span className="small-label">
              {t("Selección de trabajo", "Selected work")} ↓
            </span>
            <p>
              {t(
                "Un LLM propone. El código verifica.",
                "An LLM proposes. Code verifies.",
              )}
            </p>
            <span>{t("Desliza para leer", "Scroll to read")} ↓</span>
          </div>
          <div className="headlines">
            {["gridedge", "forecast", "webx"].map((id, i) => (
              <a href={`#${id}`} key={id}>
                <span className="eyebrow">
                  0{i + 2} / {projects.find((p) => p.id === id)!.name}
                </span>
                <span>
                  {id === "gridedge"
                    ? t(
                        "Decidir sin mirar al futuro.",
                        "Decide without seeing the future.",
                      )
                    : id === "forecast"
                      ? t(
                          "429 tests. Cero fe ciega.",
                          "429 tests. No blind faith.",
                        )
                      : t(
                          "Contexto con procedencia.",
                          "Context with provenance.",
                        )}
                  <i>↗</i>
                </span>
              </a>
            ))}
          </div>
          <details className="work-index" id="indice-casos">
            <summary>
              {t("Ver los 7 casos", "View all 7 cases")}
              <span>↗</span>
            </summary>
            <nav aria-label={t("Índice de proyectos", "Project index")}>
              {["hermes", ...order].map((id, i) => (
                <a key={id} href={`#${id}`}>
                  <span>0{i + 1}</span>
                  {projects.find((p) => p.id === id)!.name}
                  <span>↗</span>
                </a>
              ))}
            </nav>
          </details>
        </section>
        <section id="hermes" className="hermes feature-section">
          <div className="section-kicker">
            <span>01 / {t("Reportaje principal", "Cover story")}</span>
            <span>
              {t(
                "IA agéntica · integración privada",
                "Agentic AI · private integration",
              )}
            </span>
          </div>
          <div className="hermes-title">
            <h2>
              Hermes<span>· GSSA 151</span>
            </h2>
            <p>
              {t(
                "Del mensaje al borrador. Con una frontera entre lo que sabe y lo que comparte.",
                "From message to draft. With a boundary between what it knows and what it shares.",
              )}
            </p>
          </div>
          <div className="hermes-spread">
            <div className="hermes-column">
              <h3>
                {t("Saber decir", "Knowing when to say")}
                <br />
                <em>{t("«esto no».", "“not this.”")}</em>
              </h3>
              <p>
                {t(
                  "Integré agentes en WhatsApp y tareas programadas para ayudar a un equipo scout donde ya trabaja. Perfiles especialistas, herramientas MCP y código que valida antes de compartir.",
                  "I integrated agents into WhatsApp and scheduled tasks to help a scout team where it already works. Specialist profiles, MCP tools and code that validates before sharing.",
                )}
              </p>
              <p className="hermes-caption">
                {t(
                  "Construido sobre Hermes Agent, de Nous Research. La integración y sus controles son mi trabajo; el motor es abierto.",
                  "Built on Hermes Agent by Nous Research. The integration and its controls are my work; the engine is open source.",
                )}
              </p>
              <span className="hand-note">
                {t(
                  "Toca una versión. Mira qué cambia.",
                  "Choose a version. See what changes.",
                )}{" "}
                ↗
              </span>
            </div>
            <Proof lang={lang} />
          </div>
          <div
            className="hermes-flow"
            aria-label={t(
              "Flujo conceptual de Hermes",
              "Conceptual Hermes flow",
            )}
          >
            {[
              t("WhatsApp / tarea", "WhatsApp / schedule"),
              t("Perfil especialista", "Specialist profile"),
              "MCP + Python",
              t("Validación", "Validation"),
              t("Borrador, no envío", "Draft, not sent"),
            ].map((s, i) => (
              <span key={s}>
                <small>0{i + 1}</small>
                {s}
                {i < 4 && <b aria-hidden="true">→</b>}
              </span>
            ))}
          </div>
          <div id="caso-hermes">
            <Details project={hermes} lang={lang} />
          </div>
          <p className="hermes-related">
            {t("Otro producto, mismo equipo:", "Another product, same team:")}{" "}
            <a href="#gssa">
              {t(
                "el asignador web que desplegué para GSSA 151",
                "the allocation web app I shipped for GSSA 151",
              )}{" "}
              ↗
            </a>
          </p>
        </section>
        <section id="casos" className="work">
          <div className="section-kicker">
            <span>02—07 / {t("Trabajo seleccionado", "Selected work")}</span>
            <span>
              {t("Cada decisión, una prueba.", "Every decision, a proof.")}
            </span>
          </div>
          {order.map((id, i) => {
            const p = projects.find((q) => q.id === id)!;
            return (
              <article
                className={`report report-${id} ${i > 2 ? "field-note" : ""}`}
                id={id}
                key={id}
              >
                <div className="report-meta">
                  <span>0{i + 2}</span>
                  <span>{p.name}</span>
                  <span>
                    {id === "gssa"
                      ? t("En producción", "In production")
                      : id === "frontera"
                        ? t("iOS · en desarrollo", "iOS · in development")
                        : t("Código privado", "Private source")}
                  </span>
                </div>
                <div className="report-opening">
                  <div>
                    <p className="eyebrow">{p.category[lang]}</p>
                    <h2>{titles[id][lang === "es" ? 0 : 1]}</h2>
                    <p className="report-description">{p.description[lang]}</p>
                  </div>
                  {i < 3 ? (
                    <CaseFigure id={id} lang={lang} />
                  ) : (
                    <div className="field-metric">
                      <span>
                        {id === "oddslens"
                          ? lang === "es"
                            ? "−22,73%"
                            : "−22.73%"
                          : id === "frontera"
                            ? "100%"
                            : "151"}
                      </span>
                      <p>
                        {id === "oddslens"
                          ? t(
                              "yield histórico del ensemble. Resultado negativo.",
                              "historical ensemble yield. A negative result.",
                            )
                          : id === "frontera"
                            ? t(
                                "local. La biometría no sale del dispositivo.",
                                "local. Biometrics never leave the device.",
                              )
                            : t(
                                "Un producto usado por personas reales.",
                                "A product used by real people.",
                              )}
                      </p>
                    </div>
                  )}
                </div>
                <Details project={p} lang={lang} />
              </article>
            );
          })}
        </section>
        <section id="proceso" className="process">
          <div className="section-kicker">
            <span>{t("Colofón / El proceso", "Colophon / The process")}</span>
            <span>
              {t("Este encargo, documentado", "This brief, documented")}
            </span>
          </div>
          <div className="process-heading">
            <h2>
              {t("Esta web también", "This site is also")}
              <br />
              <em>{t("es una prueba.", "a proof.")}</em>
            </h2>
            <p>
              {t(
                "Cómo se hizo esta web con IA. Investigación, tres conceptos y una regla: no aceptar la primera propuesta.",
                "How this site was built with AI. Research, three concepts and one rule: never accept the first proposal.",
              )}
            </p>
          </div>
          <div className="process-grid">
            <figure className="before">
              <div className="process-step">01 / {t("Antes", "Before")}</div>
              <img
                src="./process-before.jpg"
                alt={t(
                  "Portada anterior del portfolio: fondo negro, acento lima y titular sobre decisiones de datos",
                  "Previous portfolio: black background, lime accent and a headline about data decisions",
                )}
                loading="lazy"
                width="720"
                height="450"
              />
              <figcaption>
                {t(
                  "La IA quedaba detrás del dato. Cambié la jerarquía antes de cambiar la forma.",
                  "AI sat behind data. I changed the hierarchy before changing the form.",
                )}
              </figcaption>
            </figure>
            <div className="concept-sheet">
              <span className="process-step">
                02 / {t("Tres conceptos", "Three concepts")}
              </span>
              <p>
                <span>A</span>
                {t("Sistema vivo", "Living system")}
              </p>
              <p className="selected">
                <span>B</span>
                {t("Editorial en movimiento", "Editorial in motion")}
                <b>✓</b>
              </p>
              <p>
                <span>C</span>
                {t("La web se usa", "A site you use")}
              </p>
              <small>
                {t(
                  "22 destinos investigados. 5 referencias de contraste. Aquí se desarrolla solo la propuesta B.",
                  "22 destinations researched. 5 yardsticks. This site develops proposal B only.",
                )}
              </small>
            </div>
            <div className="after-sheet">
              <span className="process-step">
                03 / {t("La decisión", "The decision")}
              </span>
              <img
                src="./process-after.jpg"
                alt={t(
                  "Portada real de la propuesta B tras la primera ronda desplegada",
                  "Actual proposal B cover after the first deployed round",
                )}
                width="1440"
                height="900"
                loading="lazy"
              />
              <p>
                {t("No decorar", "Don’t decorate")}
                <br />
                {t("la verificación.", "verification.")}
                <br />
                <em>{t("Hacerla visible.", "Make it visible.")}</em>
              </p>
              <small>
                {t(
                  "Una línea retirada, una razón conservada. La composición cuenta el control.",
                  "One line removed, its reason retained. Composition explains the control.",
                )}
              </small>
            </div>
          </div>
          <details className="process-notes">
            <summary>
              {t(
                "Abrir el cuaderno de producción",
                "Open the production notebook",
              )}
              <span>↗</span>
            </summary>
            <div>
              <h3>
                {t(
                  "Investigar → componer → contrastar",
                  "Research → compose → compare",
                )}
              </h3>
              <p>
                {t(
                  "La investigación del encargo contrastó booleanSequence (una regla visible), Grids (composición con intención), 6G Studio (dos encuadres), Quynh Folio (acceso al trabajo) y 197 Historias Ilustradas (lectura alternativa). Tomé principios, no imágenes ni código de esas webs.",
                  "The brief’s research compared booleanSequence (a visible rule), Grids (purposeful composition), 6G Studio (two frames), Quynh Folio (access to work) and 197 Historias Ilustradas (alternative reading). I used principles, not their images or code.",
                )}
              </p>
              <p>
                {t(
                  "La prueba de Hermes usa un ejemplo inventado y no conecta con agentes reales. Las capturas de terceros de la investigación no se publican. El antes es una captura del propio portfolio.",
                  "The Hermes proof uses a fictional example and never connects to real agents. Third-party research screenshots are not published. The before image is from this portfolio itself.",
                )}
              </p>
              <p>
                {t(
                  "Primera crítica: despejar GitHub de la marca del hosting y hacer visible la regla. Segunda: conservar el foco al leer las tres versiones y convertir el motivo en comprobante. Tercera: llevar el índice de siete casos junto a Hermes en móvil. Tres rondas contrastadas en la web desplegada a 1440 y 390 px, en ambos idiomas.",
                  "First critique: clear GitHub from the hosting badge and expose the rule. Second: preserve focus while reading all three versions and turn the reason into a receipt. Third: bring the seven-case index beside Hermes on mobile. Three rounds compared on the deployed site at 1440 and 390 px, in both languages.",
                )}
              </p>
            </div>
          </details>
        </section>
        <section className="author" id="trayectoria">
          <span className="eyebrow">
            {t("Ficha de autor", "Author’s note")}
          </span>
          <h2>
            Alejandro Muñoz
            <br />
            de la Morena.
          </h2>
          <div>
            <p>
              {t(
                "Forward Deployed Engineer. Del problema de una persona al sistema que puede usar.",
                "Forward Deployed Engineer. From a person’s problem to a system they can use.",
              )}
            </p>
            <p className="placeholder">
              [{t("Trayectoria por completar", "Career summary to add")}]
            </p>
            <p className="placeholder">
              [{t("LinkedIn por completar", "LinkedIn to add")}]
            </p>
          </div>
        </section>
        <footer id="contacto">
          <div className="section-kicker">
            <span>{t("La siguiente página", "The next page")}</span>
            <a href="#">{t("Volver arriba", "Back to top")} ↑</a>
          </div>
          <h2>{t("¿Lo construimos?", "Shall we build it?")}</h2>
          <a className="contact-link" href="mailto:amdelamorena@gmail.com">
            amdelamorena@gmail.com <span>↗</span>
          </a>
          <div className="footer-bottom">
            <span>Alejandro Muñoz de la Morena · 2026</span>
            <span>
              {t(
                "Un LLM propone. El código verifica.",
                "An LLM proposes. Code verifies.",
              )}
            </span>
            <a
              href="https://github.com/AlexProGraphics"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </footer>
      </main>
    </>
  );
}
