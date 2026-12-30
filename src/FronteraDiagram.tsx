import { bi } from './data'
import type { Lang } from './data'

export default function FronteraDiagram({ lang, decorative = false }: { lang: Lang; decorative?: boolean }) {
  const nodes = [
    { x: 16, y: 45, title: 'HealthKit', detail: bi('Datos de salud', 'Health data') },
    { x: 216, y: 45, title: bi('5 paquetes SPM', '5 SPM packages')[lang], detail: bi('Motores sin I/O', 'I/O-free engines') },
    { x: 216, y: 150, title: 'SwiftData', detail: bi('Almacén local', 'Local store') },
    { x: 16, y: 150, title: 'SwiftUI · WidgetKit', detail: bi('Interfaz iOS 17+', 'iOS 17+ interface') },
  ]

  return <svg className="system-diagram" viewBox="0 0 390 228" role="img" aria-hidden={decorative || undefined} aria-label={bi(
    'HealthKit alimenta cinco paquetes SPM de cálculo sin I/O. SwiftData guarda los resultados en local para SwiftUI y WidgetKit.',
    'HealthKit feeds five I/O-free SPM packages. SwiftData stores results locally for SwiftUI and WidgetKit.',
  )[lang]}>
    <text className="diagram-caption" x="16" y="24">{bi('TODO EN EL DISPOSITIVO', 'ON-DEVICE PIPELINE')[lang]}</text>
    <path className="diagram-wires" d="M174 73h42m-7-4 7 4-7 4M295 101v49m-4-7 4 7 4-7M216 178h-42m7-4-7 4 7 4"/>
    {nodes.map(({ x, y, title, detail }) => <g key={title} transform={`translate(${x} ${y})`}>
      <rect className="diagram-node" width="158" height="56" rx="5"/>
      <text x="79" y="24" textAnchor="middle">{title}</text>
      <text className="diagram-detail" x="79" y="42" textAnchor="middle">{detail[lang]}</text>
    </g>)}
  </svg>
}
