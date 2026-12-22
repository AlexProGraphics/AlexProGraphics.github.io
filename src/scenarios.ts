import { bi, projects } from "./data.ts";
import type { Bilingual } from "./data.ts";
type Stage = {
  status: Bilingual;
  title: Bilingual;
  body: Bilingual;
  artifacts: Bilingual[];
};
export type Scenario = {
  id: string;
  label: Bilingual;
  title: Bilingual;
  projects: string[];
  steps: Stage[];
  result: Bilingual;
  team: Bilingual;
  blocked: Bilingual;
  corrected: Bilingual;
  limit: Bilingual;
};
const stage = (
  status: Bilingual,
  title: Bilingual,
  body: Bilingual,
  artifacts: Bilingual[],
): Stage => ({ status, title, body, artifacts });
export const scenarios: Scenario[] = [
  {
    id: "agenda",
    label: bi("COORDINAR UN EQUIPO", "COORDINATE A TEAM"),
    title: bi(
      "Una agenda. Cero notas privadas.",
      "An agenda. No private notes.",
    ),
    projects: ["hermes"],
    team: bi(
      "Planificador → especialista de agenda → validador",
      "Planner → agenda specialist → validator",
    ),
    blocked: bi(
      "Una nota privada de prueba incluida en la propuesta.",
      "A fictional private note included in the proposal.",
    ),
    corrected: bi(
      "Se retira la nota. Solo pasan hechos ficticios aprobados.",
      "The note is removed. Only approved fictional facts pass.",
    ),
    limit: bi(
      "Borrador local. No escribe en el calendario ni envía mensajes.",
      "Local draft. No calendar writes or messages sent.",
    ),
    result: bi(
      "Agenda preparada. Privacidad conservada.",
      "Agenda prepared. Privacy preserved.",
    ),
    steps: [
      stage(
        bi("ENCARGO RECIBIDO", "BRIEF RECEIVED"),
        bi("Primero, dividir el trabajo.", "First, split the work."),
        bi(
          "Preparar la agenda del equipo Horizonte, un grupo completamente ficticio. El plan separa consultar, redactar y validar.",
          "Prepare an agenda for Horizon, an entirely fictional team. The plan separates reading, drafting and validating.",
        ),
        [
          bi(
            "01 / Consultar calendario de prueba",
            "01 / Read the test calendar",
          ),
          bi(
            "02 / Preparar un borrador, no un envío",
            "02 / Prepare a draft, not a message",
          ),
        ],
      ),
      stage(
        bi("HERRAMIENTAS SIMULADAS", "SIMULATED TOOLS"),
        bi(
          "Leer no es permiso para compartir.",
          "Reading is not permission to share.",
        ),
        bi(
          "El especialista lee un calendario ficticio de solo lectura. Un editor local propone una agenda; contiene una nota privada de prueba.",
          "The specialist reads a fictional read-only calendar. A local editor proposes an agenda; it contains a fictional private note.",
        ),
        [
          bi(
            "Calendario de prueba / Viernes, 18:00",
            "Test calendar / Friday, 18:00",
          ),
          bi(
            "Editor de borradores / propuesta sin publicar",
            "Draft editor / unpublished proposal",
          ),
        ],
      ),
      stage(
        bi("SALIDA RETENIDA", "OUTPUT HELD"),
        bi("La propuesta no pasa.", "The proposal does not pass."),
        bi(
          "El contrato detecta una nota privada. No basta con que el texto suene bien: esa información no está aprobada para compartirse.",
          "The contract detects a private note. Sounding convincing is not enough: this information is not approved for sharing.",
        ),
        [
          bi("Fallo / private_note presente", "Failed / private_note present"),
          bi(
            "Borrador bloqueado · nada enviado",
            "Draft blocked · nothing sent",
          ),
        ],
      ),
      stage(
        bi("CORRECCIÓN APLICADA", "CORRECTION APPLIED"),
        bi(
          "Menos contexto. La respuesta correcta.",
          "Less context. The right answer.",
        ),
        bi(
          "Se elimina la nota y se comprueba el alcance. Permanecen el horario ficticio y los temas aprobados: logística y próximas tareas.",
          "The note is removed and scope is checked. The fictional time and approved topics remain: logistics and upcoming tasks.",
        ),
        [
          bi("Privacidad / superada", "Privacy / passed"),
          bi(
            "Alcance / equipo ficticio Horizonte",
            "Scope / fictional Horizon team",
          ),
        ],
      ),
      stage(
        bi("BORRADOR VERIFICADO", "DRAFT VERIFIED"),
        bi(
          "Listo para revisar. No para enviar solo.",
          "Ready to review. Not to send itself.",
        ),
        bi(
          "Viernes, 18:00. 1. Revisar logística. 2. Acordar tareas. La salida termina en borrador: la decisión de compartir sigue siendo humana.",
          "Friday, 18:00. 1. Review logistics. 2. Agree tasks. The output remains a draft: the decision to share is still human.",
        ),
        [
          bi(
            "Agenda ficticia · sin datos privados",
            "Fictional agenda · no private data",
          ),
          bi("Envíos realizados / ninguno", "Messages sent / none"),
        ],
      ),
    ],
  },
  {
    id: "cutoff",
    label: bi("DECIDIR CON DATOS", "DECIDE WITH DATA"),
    title: bi(
      "Una decisión. Sin mirar al futuro.",
      "A decision. No future peeking.",
    ),
    projects: ["gridedge", "forecast"],
    team: bi(
      "Planificador → analista → validador temporal",
      "Planner → analyst → time validator",
    ),
    blocked: bi(
      "Un dato ficticio posterior al corte temporal.",
      "A fictional record later than the time cutoff.",
    ),
    corrected: bi(
      "Solo pasan registros disponibles antes del corte.",
      "Only records available before the cutoff pass.",
    ),
    limit: bi(
      "Sin cotizaciones, consejo financiero ni predicción en vivo.",
      "No quotes, financial advice or live prediction.",
    ),
    result: bi(
      "Evaluar con lo que se sabía entonces.",
      "Evaluate with what was known then.",
    ),
    steps: [
      stage(
        bi("ENCARGO RECIBIDO", "BRIEF RECEIVED"),
        bi("Poner fecha al conocimiento.", "Put a date on knowledge."),
        bi(
          "Evaluar un escenario eléctrico inventado con un corte a las 12:00. Lo publicado después no puede participar.",
          "Evaluate a fictional power-market scenario with a 12:00 cutoff. Anything published later cannot take part.",
        ),
        [
          bi("Corte ficticio / 12:00", "Fictional cutoff / 12:00"),
          bi(
            "Objetivo / informe, no orden de mercado",
            "Goal / report, not a market order",
          ),
        ],
      ),
      stage(
        bi("HERRAMIENTAS SIMULADAS", "SIMULATED TOOLS"),
        bi("La fecha también es un dato.", "The timestamp is data, too."),
        bi(
          "Un lector local reúne dos registros de prueba. El analista propone evaluarlos juntos antes de comprobar su publicación.",
          "A local reader gathers two test records. The analyst proposes evaluating them together before checking publication times.",
        ),
        [
          bi(
            "Registro A / disponible a las 11:40",
            "Record A / available at 11:40",
          ),
          bi(
            "Registro B / publicado a las 12:15",
            "Record B / published at 12:15",
          ),
        ],
      ),
      stage(
        bi("SALIDA RETENIDA", "OUTPUT HELD"),
        bi("El futuro se ha colado.", "The future slipped in."),
        bi(
          "B es posterior al corte. La evaluación quedaría contaminada aunque el resultado pareciera mejor.",
          "B is later than the cutoff. The evaluation would be contaminated even if its result looked better.",
        ),
        [
          bi("Fallo / 12:15 > 12:00", "Failed / 12:15 > 12:00"),
          bi(
            "Evaluación bloqueada por fuga temporal",
            "Evaluation blocked by time leakage",
          ),
        ],
      ),
      stage(
        bi("CORRECCIÓN APLICADA", "CORRECTION APPLIED"),
        bi("Retirar, no justificar.", "Remove it. Don’t rationalize it."),
        bi(
          "Se excluye B y se conserva A. Se documenta qué se excluyó y por qué, sin fabricar una métrica de rendimiento.",
          "B is excluded and A retained. The report records what was excluded and why, without inventing a performance metric.",
        ),
        [
          bi("Registro B / excluido", "Record B / excluded"),
          bi(
            "Comprobación point-in-time / superada",
            "Point-in-time check / passed",
          ),
        ],
      ),
      stage(
        bi("INFORME VERIFICADO", "REPORT VERIFIED"),
        bi(
          "Una decisión auditable empieza aquí.",
          "An auditable decision starts here.",
        ),
        bi(
          "Este ejemplo solo verifica admisibilidad temporal. GridEdge aporta evaluación walk-forward; Forecast Engine, calibración y trazabilidad.",
          "This example only checks time admissibility. GridEdge supplies walk-forward evaluation; Forecast Engine, calibration and traceability.",
        ),
        [
          bi("Rendimiento / no calculado", "Performance / not calculated"),
          bi("Salida / informe de prueba local", "Output / local test report"),
        ],
      ),
    ],
  },
  {
    id: "sources",
    label: bi("PREPARAR CONTEXTO PARA IA", "PREPARE CONTEXT FOR AI"),
    title: bi(
      "Fuentes útiles. Origen a la vista.",
      "Useful sources. Origins intact.",
    ),
    projects: ["webx"],
    team: bi(
      "Planificador → preparador → validador de fuentes",
      "Planner → preparer → source validator",
    ),
    blocked: bi(
      "Una afirmación con una referencia inexistente.",
      "A claim citing a nonexistent reference.",
    ),
    corrected: bi(
      "Se retira la afirmación. Solo se citan IDs locales existentes.",
      "The claim is removed. Only existing local IDs are cited.",
    ),
    limit: bi(
      "Fixtures locales. No navega ni extrae contenido de terceros.",
      "Local fixtures. No browsing or extraction from third parties.",
    ),
    result: bi(
      "Contexto legible. Fuentes rastreables.",
      "Readable context. Traceable sources.",
    ),
    steps: [
      stage(
        bi("ENCARGO RECIBIDO", "BRIEF RECEIVED"),
        bi("El contexto necesita procedencia.", "Context needs provenance."),
        bi(
          "Preparar dos documentos ficticios para IA. Cada fragmento conserva un ID de origen; nada se descarga de internet.",
          "Prepare two fictional documents for AI. Each fragment keeps a source ID; nothing is downloaded from the internet.",
        ),
        [
          bi("Fuente local / DOC-01", "Local source / DOC-01"),
          bi("Fuente local / DOC-02", "Local source / DOC-02"),
        ],
      ),
      stage(
        bi("HERRAMIENTAS SIMULADAS", "SIMULATED TOOLS"),
        bi(
          "Una ingesta. Tres formas de usarla.",
          "One ingestion. Three ways to use it.",
        ),
        bi(
          "Se simulan salidas Markdown, JSON e índice FTS5. La propuesta introduce una cita DOC-03 que no existe.",
          "Markdown, JSON and an FTS5 index are simulated. The proposal introduces a DOC-03 citation that does not exist.",
        ),
        [
          bi("Salida / Markdown + JSON", "Output / Markdown + JSON"),
          bi(
            "Búsqueda / índice FTS5 ilustrado",
            "Search / illustrated FTS5 index",
          ),
        ],
      ),
      stage(
        bi("SALIDA RETENIDA", "OUTPUT HELD"),
        bi("Sin fuente, no hay afirmación.", "No source, no claim."),
        bi(
          "El validador contrasta IDs con el inventario. DOC-03 no está entre los documentos locales.",
          "The validator checks IDs against the inventory. DOC-03 is not among the local documents.",
        ),
        [
          bi("Fallo / DOC-03 no existe", "Failed / DOC-03 does not exist"),
          bi(
            "Propuesta bloqueada por referencia inválida",
            "Proposal blocked by invalid reference",
          ),
        ],
      ),
      stage(
        bi("CORRECCIÓN APLICADA", "CORRECTION APPLIED"),
        bi("Dejar lo que se puede sostener.", "Keep what can be supported."),
        bi(
          "Se elimina la afirmación sin respaldo. El contexto mantiene solo fragmentos enlazados a DOC-01 y DOC-02.",
          "The unsupported claim is removed. Context keeps only fragments linked to DOC-01 and DOC-02.",
        ),
        [
          bi("Referencias / DOC-01, DOC-02", "References / DOC-01, DOC-02"),
          bi("IDs existentes / comprobados", "Existing IDs / checked"),
        ],
      ),
      stage(
        bi("CONTEXTO VERIFICADO", "CONTEXT VERIFIED"),
        bi("La prueba viaja con el texto.", "Proof travels with the text."),
        bi(
          "Se conserva fuente y formato. En webx, esa disciplina convierte contenido web en contexto útil respetando las reglas de origen.",
          "Source and format are preserved. In webx, this discipline turns web content into useful context while respecting source rules.",
        ),
        [
          bi("Navegación externa / ninguna", "External browsing / none"),
          bi(
            "Salida / dos fuentes ficticias",
            "Output / two fictional sources",
          ),
        ],
      ),
    ],
  },
];
export const nextStep = (step: number) => Math.min(Math.max(0, step) + 1, 4);
export function makeReceipt(scenario: Scenario, step: number) {
  if (step !== 4) return null;
  const known = new Set(projects.map((p) => p.id));
  if (
    !scenario.projects.length ||
    scenario.projects.some((id) => !known.has(id))
  )
    throw new Error("Unknown evidence ID");
  return {
    projectIds: scenario.projects,
    delivery: "draft-only" as const,
    sent: false as const,
  };
}
