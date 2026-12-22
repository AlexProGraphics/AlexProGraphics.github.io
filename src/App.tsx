import { useEffect, useState } from "react";
import { projects } from "./data";
import type { Lang, Project } from "./data";
import { scenarios, makeReceipt, nextStep } from "./scenarios";
const ordered = [
  "hermes",
  "gridedge",
  "forecast",
  "webx",
  "frontera",
  "oddslens",
  "gssa",
].map((id) => projects.find((p) => p.id === id)!);
function CaseBody({ project: p, lang }: { project: Project; lang: Lang }) {
  const t = (es: string, en: string) => (lang === "es" ? es : en);
  return (
    <div className="case-body" id={`${p.id}-evidence`}>
      <div className="case-problem">
        <span className="eyebrow">{t("EL PROBLEMA", "THE PROBLEM")}</span>
        <p>{p.problem[lang]}</p>
        <div className="stack">
          {p.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        {p.link && (
          <a
            className="text-link"
            href={p.link}
            target="_blank"
            rel="noreferrer"
          >
            {p.linkLabel?.[lang]} ↗
          </a>
        )}
      </div>
      <div>
        <h4>{t("Arquitectura", "Architecture")}</h4>
        <ol className="architecture">
          {p.architecture.map((a, i) => (
            <li key={i}>
              <span>0{i + 1}</span>
              {a[lang]}
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h4>{t("Decisiones de ingeniería", "Engineering decisions")}</h4>
        {p.decisions.map((d, i) => (
          <p key={i}>{d[lang]}</p>
        ))}
      </div>
      <div className="evidence">
        <h4>{t("Evidencia y límites", "Evidence & limitations")}</h4>
        {p.evidence.map((e, i) => (
          <p key={i}>{e[lang]}</p>
        ))}
      </div>
    </div>
  );
}
export default function App({ initialLang = "es" }: { initialLang?: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const [showReceipt, setShowReceipt] = useState(false);
  const t = (es: string, en: string) => (lang === "es" ? es : en);
  const current = scenarios[scenario];
  const receipt = makeReceipt(current, step);
  const phase = step === 3 ? 2 : step === 4 ? 3 : step;
  function frameMobile(id: string) {
    if (!window.matchMedia("(max-width: 700px)").matches) return;
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      target?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
      target?.focus({ preventScroll: true });
    });
  }
  function returnToWalkthrough(desktopId: string) {
    if (window.matchMedia("(max-width: 700px)").matches) {
      frameMobile("expediente");
    } else {
      requestAnimationFrame(() => document.getElementById(desktopId)?.focus());
    }
  }
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("portfolio-c-lang");
    } catch {
      /* Optional storage. */
    }
    const choice =
      new URLSearchParams(location.search).get("lang") ||
      (initialLang === "en" ? "en" : saved);
    if (choice === "en" || choice === "es") setLang(choice);
    const openHash = () => {
      let id: string;
      try {
        id = decodeURIComponent(location.hash.slice(1));
      } catch {
        // A malformed external fragment must not unmount the portfolio.
        return;
      }
      const element = document.getElementById(id);
      const disclosure = element?.closest("details");
      if (disclosure instanceof HTMLDetailsElement) disclosure.open = true;
      if (element)
        requestAnimationFrame(() => element.scrollIntoView({ block: "start" }));
    };
    openHash();
    window.addEventListener("hashchange", openHash);
    return () => window.removeEventListener("hashchange", openHash);
  }, [initialLang]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  function switchLang(value: Lang) {
    setLang(value);
    try {
      localStorage.setItem("portfolio-c-lang", value);
    } catch {
      /* Optional storage. */
    }
    const url = new URL(location.href);
    url.searchParams.set("lang", value);
    url.pathname = url.pathname.replace(
      /[^/]*$/,
      value === "en" ? "en.html" : "index.html",
    );
    history.replaceState(null, "", url);
  }
  return (
    <>
      <a className="skip" href="#main">
        {t("Saltar al contenido", "Skip to content")}
      </a>
      <header className="header">
        <a
          href="#"
          className="identity"
          aria-label="Alejandro Muñoz de la Morena"
        >
          <span className="monogram">
            a<span>m</span>
          </span>
          <span>
            Alejandro Muñoz
            <br />
            de la Morena
          </span>
        </a>
        <nav aria-label={t("Navegación principal", "Main navigation")}>
          <a href="#trabajo">
            {t("Trabajo", "Work")} <small>07</small>
          </a>
          <a href="#proceso">{t("El proceso", "The process")}</a>
          <a href="#contacto">{t("Hablemos", "Let’s talk")} ↗</a>
        </nav>
        <div className="language" aria-label={t("Idioma", "Language")}>
          <a
            href="./index.html?lang=es"
            aria-current={lang === "es" ? "page" : undefined}
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              )
                return;
              event.preventDefault();
              switchLang("es");
            }}
          >
            ES
          </a>
          <span>/</span>
          <a
            href="./en.html?lang=en"
            aria-current={lang === "en" ? "page" : undefined}
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              )
                return;
              event.preventDefault();
              switchLang("en");
            }}
          >
            EN
          </a>
        </div>
      </header>
      <main id="main">
        <section className="hero">
          <div className="hero-label">
            <span className="small-square" />
            FORWARD DEPLOYED ENGINEER{" "}
            <span className="edition">
              {t("PORTFOLIO / EDICIÓN C", "PORTFOLIO / EDITION C")}
            </span>
          </div>
          <div className="hero-grid">
            <div className="hero-intro">
              <h1>
                {t("Menos promesas.", "Fewer promises.")}
                <br />
                <span>{t("Más pruebas.", "More proof.")}</span>
              </h1>
              <p className="hero-copy">
                {t(
                  "Construyo equipos de agentes para trabajo real. Sistemas de IA en producción, con herramientas, criterio y verificación.",
                  "I build agent teams for real work. AI systems in production, with tools, judgment and verification.",
                )}
              </p>
              <div className="hero-actions">
                <a className="hero-cta" href="#mesa">
                  {t("Ponlos a trabajar", "Put them to work")}{" "}
                  <span aria-hidden="true">↓</span>
                </a>
                <a className="hero-work-link" href="#trabajo">
                  {t("Ver los 7 casos", "See all 7 cases")} ↗
                </a>
              </div>
            </div>
            <aside className="hero-note">
              <div className="note-corner" />
              <span className="eyebrow">
                {t("NOTA DE CAMPO / 001", "FIELD NOTE / 001")}
              </span>
              <p>
                {t("Un LLM propone.", "An LLM proposes.")}
                <br />
                <strong>{t("El código verifica.", "Code verifies.")}</strong>
              </p>
              <div className="hand-arrow" aria-hidden="true">
                ↳
              </div>
              <span>
                {t(
                  "No tienes que creerme. Aquí puedes comprobar cómo pienso.",
                  "Don’t take my word for it. See how I think, right here.",
                )}
              </span>
              <div className="mini-proof">
                <small>
                  {t("MUESTRA SIMULADA / HERMES", "SIMULATED SAMPLE / HERMES")}
                </small>
                <del>
                  × {t("Nota privada ficticia", "Fictional private note")}
                </del>
                <strong>
                  ✓{" "}
                  {t(
                    "Agenda sin datos privados",
                    "Agenda without private data",
                  )}
                </strong>
              </div>
              <a href="#hermes">Hermes · GSSA 151 ↗</a>
            </aside>
          </div>
          <div className="hero-bottom">
            <span>
              {t("DEL ENCARGO A LA EVIDENCIA", "FROM BRIEF TO EVIDENCE")}
            </span>
            <span>
              {t(
                "Elige. Comprueba. Abre el expediente.",
                "Choose. Check. Open the file.",
              )}
            </span>
            <a href="#trabajo">
              {t("O ve directo a los casos", "Or go straight to the work")} ↘
            </a>
          </div>
        </section>

        <section className="workbench" id="mesa" aria-labelledby="mesa-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                01 / {t("MESA DE ENCARGOS", "THE BRIEFING DESK")}
              </span>
              <h2 id="mesa-title">
                {t("¿Qué necesitas resolver?", "What needs solving?")}
              </h2>
            </div>
            <span className="demo-label">
              <span />
              {t("DEMO GUIONIZADA", "SCRIPTED DEMO")}
            </span>
          </div>
          <p className="demo-disclaimer">
            {t(
              "Un recorrido interactivo, no una IA en directo. Datos ficticios. Sin API, sin envíos y sin conexión a mis sistemas.",
              "An interactive walkthrough, not live AI. Fictional data. No API, no sending and no connection to my systems.",
            )}
          </p>
          <div className="desk-grid">
            <div
              className="briefs"
              role="group"
              aria-label={t("Elige un encargo", "Choose a brief")}
            >
              {scenarios.map((s, i) => (
                <button
                  key={s.id}
                  className={`brief ${scenario === i ? "selected" : ""}`}
                  onClick={() => {
                    setScenario(i);
                    setStep(0);
                    setShowReceipt(false);
                    frameMobile("expediente");
                  }}
                  aria-pressed={scenario === i}
                >
                  <span className="brief-number">0{i + 1}</span>
                  <span>
                    <span className="eyebrow">{s.label[lang]}</span>
                    <strong>{s.title[lang]}</strong>
                    <small>
                      {s.projects
                        .map((id) => projects.find((p) => p.id === id)?.name)
                        .join(" + ")}
                    </small>
                  </span>
                  <span className="brief-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              ))}
              <div className="desk-footnote">
                <span aria-hidden="true">↳</span>
                {t(
                  "Tres encargos. Un mismo principio: la salida se gana, no se da por buena.",
                  "Three briefs. One principle: an output must earn its way out.",
                )}
              </div>
            </div>
            <div className="file" id="expediente" tabIndex={-1}>
              <div className="file-tab">
                {t("EXPEDIENTE", "CASE FILE")} 0{scenario + 1}
                <span>{t("SIMULACIÓN", "SIMULATION")}</span>
              </div>
              <div className="paper">
                <div className="paper-head">
                  <span>A.M. / {current.id.toUpperCase()}</span>
                  <span>0{phase + 1} / 04</span>
                </div>
                <ol
                  className="step-tabs"
                  aria-label={t("Fases del encargo", "Brief stages")}
                >
                  {[
                    t("Plan", "Plan"),
                    t("Herramientas", "Tools"),
                    t("Comprobación", "Check"),
                    t("Respuesta", "Response"),
                  ].map((name, i) => (
                    <li
                      key={name}
                      className={
                        phase === i ? "active" : phase > i ? "done" : ""
                      }
                    >
                      <span>{phase > i ? "✓" : `0${i + 1}`}</span>
                      {name}
                    </li>
                  ))}
                </ol>
                <div
                  className={`stage-content ${step === 2 ? "is-blocked" : step >= 3 ? "is-corrected" : ""}`}
                  id="paso-actual"
                  tabIndex={-1}
                >
                  <div className="stage-phase">
                    0{phase + 1} / 04 ·{" "}
                    {
                      [
                        t("Plan", "Plan"),
                        t("Herramientas", "Tools"),
                        t("Comprobación", "Check"),
                        t("Respuesta", "Response"),
                      ][phase]
                    }
                  </div>
                  <div
                    className={`status ${step === 2 ? "blocked" : ""}`}
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    {current.steps[step].status[lang]}
                  </div>
                  <h3>{current.steps[step].title[lang]}</h3>
                  <p>{current.steps[step].body[lang]}</p>
                  {step >= 2 && (
                    <div className="revision-mark">
                      <span>
                        {step === 2 ? "×" : "✓"}{" "}
                        {step === 2
                          ? t("RETENIDO", "HELD")
                          : t("RETIRADO DEL BORRADOR", "REMOVED FROM DRAFT")}
                      </span>
                      {step === 2 ? (
                        <strong>{current.blocked[lang]}</strong>
                      ) : (
                        <del>{current.blocked[lang]}</del>
                      )}
                    </div>
                  )}
                  <div className="tool-slips">
                    {current.steps[step].artifacts.map((a, i) => (
                      <div key={i}>
                        <span aria-hidden="true">
                          {step === 2 ? "!" : step >= 3 ? "✓" : "↳"}
                        </span>
                        {a[lang]}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="paper-actions">
                  {step < 4 ? (
                    <button
                      className="button navy"
                      id="advance-step"
                      onClick={() => {
                        setStep((s) => nextStep(s));
                        setShowReceipt(false);
                        frameMobile("paso-actual");
                      }}
                    >
                      {step === 2
                        ? t("Corregir y comprobar", "Correct & check")
                        : t("Siguiente paso", "Next step")}{" "}
                      →
                    </button>
                  ) : (
                    <button
                      className="button navy"
                      id="receipt-toggle"
                      onClick={() => {
                        if (!showReceipt) frameMobile("comprobante");
                        setShowReceipt((v) => !v);
                      }}
                      aria-expanded={showReceipt}
                    >
                      {showReceipt
                        ? t("Cerrar comprobante", "Close receipt")
                        : t("Abrir comprobante", "Open receipt")}{" "}
                      ↗
                    </button>
                  )}
                  {step < 4 ? (
                    <a
                      className="plain-button"
                      href="#resultado-guion"
                      onClick={(event) => {
                        event.preventDefault();
                        const result = document.getElementById(
                          "resultado-guion",
                        ) as HTMLDetailsElement;
                        result.open = true;
                        result.scrollIntoView({ block: "start" });
                        result.focus({ preventScroll: true });
                      }}
                    >
                      {t("Leer resultado del guion", "Read scripted result")}
                    </a>
                  ) : (
                    <button
                      className="plain-button"
                      onClick={() => {
                        setStep(0);
                        setShowReceipt(false);
                        returnToWalkthrough("advance-step");
                      }}
                    >
                      {t("Verificar otra vez", "Verify again")}
                    </button>
                  )}
                </div>
                {showReceipt && receipt && (
                  <div className="receipt" id="comprobante" tabIndex={-1}>
                    <button
                      className="receipt-close plain-button"
                      onClick={() => {
                        setShowReceipt(false);
                        returnToWalkthrough("receipt-toggle");
                      }}
                    >
                      {t("Volver al expediente", "Back to case file")} ↑
                    </button>
                    <div className="receipt-top">
                      <span className="eyebrow">
                        {t("COMPROBANTE DE EJECUCIÓN", "EXECUTION RECEIPT")}
                      </span>
                      <span className="stamp">
                        {t("VERIFICADO", "VERIFIED")}
                        <small>{t("EN ESTA DEMO", "IN THIS DEMO")}</small>
                      </span>
                    </div>
                    <h4>{current.result[lang]}</h4>
                    <dl>
                      {[
                        [t("Quién", "Who"), current.team[lang]],
                        [
                          t("Qué se detuvo", "What was stopped"),
                          current.blocked[lang],
                        ],
                        [
                          t("Qué se corrigió", "What was corrected"),
                          current.corrected[lang],
                        ],
                        [t("Límite", "Limit"), current.limit[lang]],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <details className="trace">
                      <summary>
                        {t("Ver la traza completa", "Read the full trace")}
                      </summary>
                      <ol>
                        {current.steps.map((s, i) => (
                          <li key={i}>
                            {s.title[lang]} — {s.body[lang]}
                          </li>
                        ))}
                      </ol>
                    </details>
                    <div className="receipt-links">
                      {receipt.projectIds.map((id) => (
                        <a className="text-link" href={`#${id}`} key={id}>
                          {t("Evidencia real", "Real evidence")}:{" "}
                          {projects.find((p) => p.id === id)?.name} ↗
                        </a>
                      ))}
                    </div>
                    <p className="receipt-note">
                      {t(
                        "No se ha enviado nada. La verificación pertenece a este guion, no al sistema real.",
                        "Nothing was sent. This verification belongs to the script, not the real system.",
                      )}
                    </p>
                  </div>
                )}
              </div>
              <details
                className="quick-result"
                id="resultado-guion"
                tabIndex={-1}
              >
                <summary>
                  {t("Leer resultado del guion", "Read scripted result")}
                </summary>
                <span className="eyebrow">
                  {t(
                    "SOLO LECTURA · NO CAMBIA EL EXPEDIENTE",
                    "READ ONLY · DOES NOT CHANGE THE CASE FILE",
                  )}
                </span>
                <h4>{current.result[lang]}</h4>
                <p>{current.steps[4].body[lang]}</p>
                <p>{current.limit[lang]}</p>
                <a className="text-link" href="#expediente">
                  {t(
                    "Volver al expediente sin avanzar",
                    "Return without advancing",
                  )}{" "}
                  ↑
                </a>
              </details>
              <details className="static-trace">
                <summary>
                  {t(
                    "Leer los tres guiones completos sin interactuar",
                    "Read all three scripts without interacting",
                  )}
                </summary>
                {scenarios.map((script) => (
                  <section key={script.id}>
                    <h4>{script.title[lang]}</h4>
                    <ol>
                      {script.steps.map((s, i) => (
                        <li key={i}>
                          <strong>{s.title[lang]}</strong> {s.body[lang]}
                        </li>
                      ))}
                    </ol>
                    <p>{script.limit[lang]}</p>
                    {script.projects.map((id) => (
                      <a
                        className="text-link"
                        key={id}
                        href={`#${id}-evidence`}
                      >
                        {t("Ver caso real", "Read real case")}:{" "}
                        {projects.find((p) => p.id === id)?.name} ↗
                      </a>
                    ))}
                  </section>
                ))}
              </details>
            </div>
          </div>
        </section>

        <section className="hermes-section" id="hermes">
          <div className="hermes-intro">
            <span className="eyebrow">
              02 /{" "}
              {t("EL SISTEMA DETRÁS DE LA IDEA", "THE SYSTEM BEHIND THE IDEA")}
            </span>
            <div className="hermes-title">
              <h2>
                Hermes<span>· GSSA 151</span>
              </h2>
              <span className="real-label">
                {t(
                  "SISTEMA REAL / INTEGRACIÓN PRIVADA",
                  "REAL SYSTEM / PRIVATE INTEGRATION",
                )}
              </span>
            </div>
            <p>
              {t(
                "Agentes que trabajan donde ya trabaja el equipo.",
                "Agents that work where the team already works.",
              )}
            </p>
          </div>
          <div className="hermes-flow">
            {[
              t(
                "Conversación\ny tareas programadas",
                "Conversation\n& scheduled tasks",
              ),
              t("Perfiles\ny especialistas", "Profiles\n& specialists"),
              t("MCP, scripts\ny calendario", "MCP, scripts\n& calendar"),
              t("Contrato\nde validación", "Validation\ncontract"),
              t(
                "Borrador.\nNunca envío ciego.",
                "A draft.\nNever a blind send.",
              ),
            ].map((s, i) => (
              <div key={i}>
                <span>0{i + 1}</span>
                <strong>{s}</strong>
                {i < 4 && (
                  <span className="flow-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="hermes-proof">
            <span>
              <strong>178</strong>
              {t(
                "pruebas en revisión local · 3 omitidas",
                "tests in local review · 3 skipped",
              )}
            </span>
            <p>
              {t(
                "Motor abierto de Nous Research. Integración propia, privada. CI sin red ni envíos; no despliega al VPS. La demo de arriba no está conectada a Hermes.",
                "Open engine by Nous Research. My integration is private. CI has no network or sending, and does not deploy to the VPS. The demo above is not connected to Hermes.",
              )}
            </p>
          </div>
          <CaseBody project={ordered[0]} lang={lang} />
          <a className="back-link" href="#expediente">
            ↑ {t("Volver al expediente", "Back to the case file")}
          </a>
        </section>

        <section className="projects-section" id="trabajo">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                03 / {t("ÍNDICE DE EVIDENCIAS", "EVIDENCE INDEX")}
              </span>
              <h2>{t("No es solo una demo.", "Not just a demo.")}</h2>
            </div>
            <span className="index-count">01—07</span>
          </div>
          <p className="section-deck">
            {t(
              "Hermes es el punto de partida. Estos son los otros sistemas, productos y decisiones que sostienen mi forma de construir.",
              "Hermes is the starting point. These are the other systems, products and decisions behind the way I build.",
            )}
          </p>
          <a href="#hermes" className="hermes-index">
            <span>01</span>
            <strong>Hermes · GSSA 151</strong>
            <span>
              {t("Volver al caso principal", "Back to the flagship case")} ↑
            </span>
          </a>
          {ordered.slice(1).map((p, i) => (
            <details
              className={`project-row project-${p.id}`}
              key={p.id}
              id={p.id}
            >
              <summary>
                <span className="project-number">0{i + 2}</span>
                <span className="project-title">
                  <span className="eyebrow">{p.category[lang]}</span>
                  <strong>{p.name}</strong>
                  <span className="project-desc">{p.description[lang]}</span>
                </span>
                <span className="project-metric">
                  <strong>{p.metric[lang]}</strong>
                  <span>{p.metricLabel[lang]}</span>
                </span>
                <span className="project-toggle" aria-hidden="true">
                  +
                </span>
                <span className="sr-only">
                  {t("Abrir ficha completa", "Open full case study")}
                </span>
              </summary>
              <CaseBody project={p} lang={lang} />
              <div className="case-footer">
                <a className="text-link" href={`#${p.id}`}>
                  {t("Enlace a esta ficha", "Link to this case")} ↗
                </a>
                <a className="text-link" href="#expediente">
                  ↑ {t("Volver al expediente", "Back to the case file")}
                </a>
              </div>
            </details>
          ))}
        </section>

        <section className="process-section" id="proceso">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                04 / {t("EXPEDIENTE DE PRODUCCIÓN", "PRODUCTION FILE")}
              </span>
              <h2>
                {t("Esta web también", "This website is")}
                <br />
                {t("tiene una traza.", "traceable, too.")}
              </h2>
            </div>
            <p>
              {t(
                "Cómo se hizo esta web con IA. No un prompt milagroso: investigación, decisiones y correcciones visibles.",
                "How this website was built with AI. No magic prompt: research, decisions and visible corrections.",
              )}
            </p>
          </div>
          <div className="process-grid">
            <article>
              <span className="process-num">01</span>
              <h3>{t("Mirar antes de hacer.", "Look before building.")}</h3>
              <p>
                {t(
                  "22 referencias revisadas en escritorio y móvil. Cinco varas de medir: regla clara, jerarquía, encuadre móvil, salida al trabajo y acceso alternativo a la evidencia.",
                  "22 references reviewed on desktop and mobile. Five yardsticks: a clear rule, hierarchy, mobile framing, a route to the work and alternative access to evidence.",
                )}
              </p>
              <div className="reference-links">
                <a href="https://booleansequence.niceunderground.xyz/">
                  booleanSequence ↗
                </a>
                <a href="https://grids03.obys.agency/">Grids ↗</a>
                <a href="https://6g-studio.com/">6G Studio ↗</a>
                <a href="https://quynh.moe/">Quynh Folio ↗</a>
                <a href="https://www.197historiasilustradas.com/">
                  197 Historias ↗
                </a>
              </div>
            </article>
            <article>
              <span className="process-num">02</span>
              <h3>
                {t(
                  "Tres ideas. No tres pieles.",
                  "Three ideas. Not three skins.",
                )}
              </h3>
              <div className="concept-lines">
                <span>
                  A /{" "}
                  {t(
                    "Un sistema que puedes intervenir.",
                    "A system you can intervene in.",
                  )}
                </span>
                <span>
                  B /{" "}
                  {t(
                    "Una página que se corrige.",
                    "A page that corrects itself.",
                  )}
                </span>
                <strong>
                  C /{" "}
                  {t(
                    "Un encargo que deja pruebas.",
                    "A brief that leaves evidence.",
                  )}
                </strong>
              </div>
              <p>
                {t(
                  "Un escritorio de campo, amarillo ficha y tinta azul. No se escribe a un chatbot: se elige un problema y se inspecciona la respuesta.",
                  "A field desk, index-card yellow and blue ink. No chatbot input: choose a problem and inspect the response.",
                )}
              </p>
            </article>
            <article>
              <span className="process-num">03</span>
              <h3>
                {t("Criticar. Cambiar. Repetir.", "Critique. Change. Repeat.")}
              </h3>
              <div className="critique-log">
                <p>
                  {t(
                    "La prueba anónima descartó un CDN con aviso publicitario. Ronda 1: contraste y dato rechazado visible. Ronda 2: leer el resultado no equivale a verificar. Ronda 3: se recorrieron los tres encargos en ambos idiomas; se ajustaron la retícula móvil y el retorno del foco. Escritorio a 1440 px y móvil a 390 px en cada ronda.",
                    "Anonymous testing rejected a CDN with an advertising gate. Round 1: contrast and visible rejected data. Round 2: reading is not verification. Round 3: all three briefs were walked in both languages; the mobile grid and focus return were adjusted. Desktop at 1440 px and mobile at 390 px in every round.",
                  )}
                </p>
              </div>
              <small>
                {t(
                  "Registro de construcción · 22.12.2026 · 1440 / 390 px",
                  "Build record · 22 Dec 2026 · 1440 / 390 px",
                )}
              </small>
            </article>
          </div>
          <div className="before-after">
            <figure>
              <img
                src="./process/antes-1440.jpg"
                width="1440"
                height="900"
                alt={t(
                  "Antes: portfolio oscuro con gráfico de previsión y acentos verdes",
                  "Before: dark portfolio with a forecasting chart and green accents",
                )}
                loading="lazy"
              />
              <figcaption>
                {t(
                  "ANTES / 21.12.2026 · 1440 PX",
                  "BEFORE / 21 DEC 2026 · 1440 PX",
                )}
              </figcaption>
            </figure>
            <div className="after-poster">
              <span className="eyebrow">
                {t("DESPUÉS / LA DECISIÓN", "AFTER / THE DECISION")}
              </span>
              <strong>
                {t("De hablar de IA", "From talking AI")}
                <br />
                <span>↳ {t("a usar la prueba.", "to using proof.")}</span>
              </strong>
              <p>
                {t(
                  "La portada dejó de ser un gráfico de previsión. Ahora puedes revisar qué se bloquea, qué se corrige y qué sale.",
                  "The cover is no longer a forecasting chart. Inspect what is stopped, what is corrected and what gets through.",
                )}
              </p>
            </div>
          </div>
        </section>
        <section className="about-section" id="trayectoria">
          <span className="eyebrow">
            05 / {t("LA PERSONA DETRÁS", "THE PERSON BEHIND IT")}
          </span>
          <div>
            <h2>
              Alejandro Muñoz
              <br />
              de la Morena.
            </h2>
            <p>
              {t(
                "Construir es conectar el problema de una persona con un sistema que pueda usar. Y quedarse hasta comprobar que funciona.",
                "Building means connecting a person’s problem with a system they can use. And staying to make sure it works.",
              )}
            </p>
            <div className="placeholder">
              {t("[Resumen de trayectoria ES]", "[Career summary EN]")}
              <br />
              {t("LinkedIn: [URL de LinkedIn]", "LinkedIn: [LinkedIn URL]")}
            </div>
          </div>
        </section>
        <footer id="contacto">
          <div className="footer-top">
            <span className="eyebrow">
              {t("¿LO PONEMOS A TRABAJAR?", "SHALL WE PUT IT TO WORK?")}
            </span>
            <a href="mailto:amdelamorena@gmail.com" className="contact-title">
              {t("Hablemos.", "Let’s talk.")} <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-links">
              <a href="mailto:amdelamorena@gmail.com">amdelamorena@gmail.com</a>
              <a href="https://github.com/AlexProGraphics">GitHub ↗</a>
              <a href="#main">{t("Volver arriba", "Back to top")} ↑</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>ALEJANDRO MUÑOZ DE LA MORENA</span>
            <span>
              {t(
                "Un LLM propone. El código verifica.",
                "An LLM proposes. Code verifies.",
              )}
            </span>
            <span>© 2026</span>
          </div>
        </footer>
      </main>
    </>
  );
}
