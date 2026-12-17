import { bi } from './data'
import type { Lang } from './data'

export default function HermesDiagram({ lang, decorative = false }: { lang: Lang; decorative?: boolean }) {
  const nodes = [
    { x: 16, y: 37, title: 'WhatsApp', detail: bi('Canal de equipo', 'Team channel') },
    { x: 209, y: 37, title: 'Cron', detail: bi('Tareas programadas', 'Scheduled jobs') },
    { x: 16, y: 214, title: bi('Especialista', 'Specialist')[lang], detail: bi('Agenda del consejo', 'Council agenda') },
    { x: 209, y: 214, title: bi('Conectores', 'Connectors')[lang], detail: bi('Calendario · MCP', 'Calendar · MCP') },
  ]
  return <svg className="hermes-diagram" viewBox="0 0 390 288" role="img" aria-hidden={decorative || undefined} aria-label={bi(
    'Esquema conceptual: WhatsApp y las tareas programadas llegan a Hermes Agent. Los perfiles delimitan el acceso al especialista de agenda y a los conectores de calendario y MCP.',
    'Conceptual diagram: WhatsApp and scheduled tasks reach Hermes Agent. Profiles scope access to the agenda specialist and the calendar and MCP connectors.',
  )[lang]}>
    <text className="hermes-diagram-caption" x="16" y="22">{bi('MAPA DEL SISTEMA', 'SYSTEM MAP')[lang]}</text>
    <g className="hermes-diagram-wires">
      <path d="M98 87v14l48 19M292 87v14l-48 19M146 180l-48 20v14M244 180l48 20v14"/>
      <path className="hermes-diagram-signal" d="M98 87v14l48 19M292 87v14l-48 19M146 180l-48 20v14M244 180l48 20v14"/>
    </g>
    {nodes.map(({ x, y, title, detail }) => <g key={title} transform={`translate(${x} ${y})`}>
      <rect className="hermes-diagram-node" width="165" height="50" rx="5"/>
      <text x="82.5" y="21" textAnchor="middle">{title}</text>
      <text className="hermes-diagram-detail" x="82.5" y="38" textAnchor="middle">{detail[lang]}</text>
    </g>)}
    <rect className="hermes-diagram-core" x="90" y="120" width="210" height="60" rx="6"/>
    <circle cx="125" cy="142" r="3" fill="currentColor"/>
    <text className="hermes-diagram-core-title" x="195" y="146" textAnchor="middle">Hermes Agent</text>
    <text className="hermes-diagram-detail" x="195" y="166" textAnchor="middle">{bi('Perfiles · Controles', 'Profiles · Guardrails')[lang]}</text>
  </svg>
}
