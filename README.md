# Sistema vivo · propuesta A

Rediseño independiente del portfolio de Alejandro Muñoz de la Morena. Taller de agentes con cerámica mate, latón, Fraunces y Manrope. **No fusionar sin elegir esta propuesta.** `main` y GitHub Pages siguen siendo producción; esta rama no publica allí.

## Desarrollo y exportación

```sh
nvm use
npm install
npm run dev
npm run check
npm test
npm run build
npm run preview
```

Node 24 (`.nvmrc`). No hay hooks de pre-commit. `npm run build` genera HTML completo en español (`dist/index.html`) e inglés (`dist/english.html`), y copia la exportación a `release/`. El módulo de Three.js solo se carga cerca del taller; las fichas y la lámina SVG original ya están en el HTML. Para previsualizar con Vite hay que construir primero: la exportación bilingüe es la ruta de lectura final.

## Hosting aislado

La carpeta `release/` se versiona intencionadamente para el hosting anónimo gratuito de raw.githack. URL de desarrollo:

`https://raw.githack.com/AlexProGraphics/AlexProGraphics.github.io/redesign-a-sistema-vivo/release/index.html`

Para la entrega se usa `https://rawcdn.githack.com/AlexProGraphics/AlexProGraphics.github.io/COMMIT/release/index.html`, con un commit inmutable. No depende de esta VM ni de una sesión Devin. El servicio puede mostrar una confirmación anti-phishing al abrir HTML por primera vez y no ofrece SLA; no se evade ni oculta. Los activos usan rutas relativas. No hace falta cuenta, API key ni modificar Pages. Nunca ejecutar `workflow_dispatch` contra `main` para esta propuesta. El workflow también bloquea publicaciones manuales desde otras ramas.

## Contenido y controles

- `src/data.ts`: las siete fichas bilingües originales, sin reducir sus evidencias ni publicar código privado.
- `src/machine.ts`: estados y salidas ficticias permitidas; una nota privada invalida inmediatamente el borrador anterior. Las pruebas recorren secuencias de acciones, incluida la llegada tardía de un resultado.
- `src/workshop3d.ts`: escena original de primitivas, geometría redondeada y sombras simples; renderiza solo cuando cambia algo y pausa fuera de vista o con pestaña oculta.
- `src/MachinePoster.tsx`: lámina SVG original, presente antes del JavaScript. Movimiento reducido evita cargar Three.js. Un error de importación o de WebGL no elimina la explicación ni las fichas.
- ES/EN son documentos estáticos separados. No hay backend, telemetría, peticiones a modelos, credenciales ni envíos.
- Las fichas secundarias usan `details` nativo; cada caso tiene un ancla persistente y conserva problema, arquitectura, decisiones, stack y evidencia.

## Privacidad, licencias y marcadores

Solo se incluye la captura propia del portfolio anterior, nunca capturas de terceros. La demo solo usa datos inventados y siempre acaba en borrador. Los enlaces públicos existentes se conservan. Las cifras son instantáneas de la revisión original, no mediciones de este rediseño ni métricas en vivo.

Fuentes autohospedadas: Fraunces y Manrope, SIL OFL. Three.js y React: MIT. Avisos en `public/licenses/`. La dirección de arte, modelos, diagramas y código de la interfaz son originales. Para completar: `[Resumen de trayectoria ES]`, `[Career summary EN]` y `[URL de LinkedIn]` / `[LinkedIn URL]`; este último no es un enlace hasta disponer del dato real.
