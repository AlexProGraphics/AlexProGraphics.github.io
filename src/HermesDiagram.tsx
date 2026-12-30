import { bi } from './data'
import type { Lang } from './data'

export default function HermesDiagram({ lang, decorative = false }: { lang: Lang; decorative?: boolean }) {
  const nodes = [
    { x: 13, y: 43, title: 'WhatsApp', detail: bi('Mensajes', 'Messages') },
    { x: 138, y: 43, title: 'Cron', detail: bi('Tareas', 'Schedules') },
    { x: 263, y: 43, title: bi('App web', 'Web app')[lang], detail: bi('Asignación', 'Allocation') },
    { x: 13, y: 215, title: bi('Especialista', 'Specialist')[lang], detail: bi('Consejo', 'Council agenda') },
    { x: 138, y: 215, title: bi('Conectores', 'Connectors')[lang], detail: bi('Calendario/MCP', 'Calendar/MCP') },
    { x: 263, y: 215, title: 'Turso/libSQL', detail: bi('Datos web', 'Web data') },
  ]
  return <svg className="system-diagram" viewBox="0 0 390 283" role="img" aria-hidden={decorative || undefined} aria-label={bi(
    'Vista conceptual de WhatsApp, Cron y la app web junto a Hermes Agent. Los perfiles y guardrails delimitan el acceso al especialista de agenda y a los conectores de calendario y MCP. Turso guarda los datos de la app web.',
    'Conceptual view of WhatsApp, Cron and the web app alongside Hermes Agent. Profiles and guardrails scope the council agenda specialist and calendar and MCP connectors. Turso stores web app data.',
  )[lang]}>
    <text className="diagram-caption" x="13" y="24">{bi('MAPA CONCEPTUAL', 'CONCEPTUAL SYSTEM MAP')[lang]}</text>
    <path className="diagram-wires" d="M70 94v16l59 15m-8 2 8-2-6-6M195 94v31m-4-7 4 7 4-7M145 179l-75 20v16m-4-7 4 7 4-7M195 179v36m-4-7 4 7 4-7M320 94v121m-4-7 4 7 4-7"/>
    <path className="diagram-wires diagram-context" d="M320 110l-59 15"/>
    {nodes.map(({ x, y, title, detail }) => <g key={title} transform={`translate(${x} ${y})`}>
      <rect className="diagram-node" width="114" height="51" rx="5"/>
      <text x="57" y="22" textAnchor="middle">{title}</text>
      <text className="diagram-detail" x="57" y="39" textAnchor="middle">{detail[lang]}</text>
    </g>)}
    <rect className="diagram-core" x="97" y="125" width="196" height="54" rx="5"/>
    <text className="diagram-core-title" x="195" y="147" textAnchor="middle">Hermes Agent</text>
    <text className="diagram-detail" x="195" y="165" textAnchor="middle">{bi('Perfiles y guardrails', 'Profiles & guardrails')[lang]}</text>
  </svg>
}
