export default function MachinePoster({ blocked = false }: { blocked?: boolean }) {
  return <svg className="machine-poster" viewBox="0 0 800 550" aria-hidden="true">
    <defs><linearGradient id="clay" x2="0" y2="1"><stop stopColor="#e8c4a4"/><stop offset="1" stopColor="#bd8b6e"/></linearGradient><linearGradient id="porcelain" x2=".5" y2="1"><stop stopColor="#fff8e8"/><stop offset="1" stopColor="#d4bc9c"/></linearGradient><filter id="shadow"><feDropShadow dx="0" dy="22" stdDeviation="17" floodColor="#503524" floodOpacity=".18"/></filter></defs>
    <g filter="url(#shadow)"><path d="M55 288 475 73 755 255 335 482Z" fill="#ceb697"/><path d="M55 275 475 60 755 242 335 469Z" fill="#eee0cb"/><path d="M55 275v13l280 194v-13M335 469l420-227v13" fill="#bf9e79"/>
    <g stroke="#bb955f" fill="none" strokeWidth="3"><path d="m130 284 345-175 189 124-344 184Z"/><path d="m151 294 324-165 167 109-322 172Z"/><path d="m260 231 48 32 46-24m42-21 53-26 43 28"/></g>
    <path d="m111 257 80-41 65 44-80 41Z" fill="#9e392d"/><path d="m111 257v35l65 44v-35m0 0 80-41v35l-80 41" fill="#793a31"/><path d="m135 255 50-25 43 28-50 25Z" fill="#f8e8d1"/><path d="m135 255 44 4 6-29" fill="none" stroke="#b79574"/>
    <g fill="url(#porcelain)" stroke="#bca283" strokeWidth="1"><path d="m293 150 45-23 47 31v49l-46 24-46-31Z"/><path d="m350 118 45-23 47 31v49l-46 24-46-31Z"/><path d="m350 194 45-23 47 31v49l-46 24-46-31Z"/></g>
    <g fill="#245a63"><ellipse cx="339" cy="162" rx="12" ry="7"/><ellipse cx="397" cy="130" rx="12" ry="7"/><ellipse cx="397" cy="207" rx="12" ry="7"/></g>
    <path d="m465 246v-94l28-14 77 52v94l-25 13v-77l-52-35v77Z" fill="url(#clay)"/>
    <path d="m480 210 69 45" stroke={blocked ? '#9e392d' : '#c69052'} strokeWidth="14"/>
    <path d="m539 326 80-41 71 47-80 43Z" fill="#245a63"/><path d="m539 326v24l71 47v-22l80-43v24l-80 41" fill="#16414a"/><path d="m559 326 61-31 49 32-61 33Z" fill="#f8ecd9"/><path d="m593 328 12 8 26-14" fill="none" stroke="#245a63" strokeWidth="4"/>
    <path d="m291 315 43-22 35 23-43 23Z" fill="#c69052"/><path d="m291 315v7l35 24v-7l43-23v7l-43 23" fill="#8a633b"/>
    </g><g fontFamily="sans-serif" fontSize="13" fill="#6d5441"><text x="104" y="372">01 / INPUT</text><text x="293" y="105">02 / AGENTS</text><text x="510" y="130">03 / CHECK</text><text x="611" y="423">04 / DRAFT</text></g>
  </svg>
}
