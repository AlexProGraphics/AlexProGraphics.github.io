# Sistema vivo · propuesta A

Rediseño independiente del portfolio de Alejandro Muñoz de la Morena: taller de agentes con cerámica mate, latón, Fraunces y Manrope. **No fusionar sin elegir esta propuesta.** `main` y GitHub Pages siguen siendo producción; esta rama no publica allí.

**Probar:** https://alejandro-sistema-vivo.deed.page/ · [English](https://alejandro-sistema-vivo.deed.page/english.html)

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

Node 24 (`.nvmrc`). No hay hooks de pre-commit. `npm run build` genera HTML completo en español (`dist/index.html`) e inglés (`dist/english.html`), y copia la exportación a `release/`. El módulo Three.js se difiere; fichas y lámina SVG original ya están en el HTML. La lectura final se comprueba con `npm run preview` después del build, no solo en el servidor de desarrollo.

## Hosting aislado y gratuito

Se publica `release/` en **deed.page**, plan Free: almacenamiento externo a la VM, sin registro ni expiración configurada. Abre de forma anónima y añade una pequeña marca del proveedor y un enlace Report abuse. No se ha comprado nada ni se oculta la marca. Que el proveedor marque el sitio como `permanent: true` significa que no hay TTL; no constituye garantía de disponibilidad eterna ni SLA.

La primera publicación se hizo mediante PUT de un tar.gz de la exportación a `https://deed.page/v1/sites?slug=alejandro-sistema-vivo`, con `Content-Type: application/gzip`. El token generado queda únicamente como secreto del bot `DEED_PORTFOLIO_A_TOKEN`, nunca en el repo, en la exportación ni en un navegador visitante. Las actualizaciones usan ese token en Authorization desde un entorno de confianza. API oficial: https://deed.page/llms.txt.

La carpeta `release/` se versiona para que la exportación sea inspeccionable y trasladable a otro hosting estático. Rutas relativas y fuentes locales evitan depender de un CDN. Se descartaron Devin Apps (autenticación/dependencia de sesión) y rawcdn.githack (pantalla intermedia publicitaria en la primera visita). No hace falta ninguna clave en la web ni modificar Pages. Nunca ejecutar `workflow_dispatch` contra `main` para esta propuesta; el workflow bloquea publicaciones manuales desde otras ramas.

## Contenido, accesibilidad y privacidad

- `src/data.ts`: siete fichas bilingües originales sin reducir evidencias ni publicar código privado.
- `src/machine.ts`: estados y salidas ficticias; una nota privada invalida el borrador. Pruebas sobre secuencias de acciones, incluida llegada tardía de resultados.
- `src/workshop3d.ts`: escena original, render bajo demanda, pausa fuera de vista/con pestaña oculta y DPR limitado. No se obliga a usar WebGL para leer.
- `src/MachinePoster.tsx`: lámina SVG original antes de JavaScript. Movimiento reducido evita cargar Three.js. Un error de importación/WebGL deja la lámina y las fichas.
- ES/EN son documentos estáticos. Sin JS hay una explicación y `details` nativos, sin controles de ensayo inertes. Con JS, teclado y estado anunciado mediante aria-live.
- No hay backend, modelos, telemetría propia, credenciales en cliente ni envíos. La demo es guionizada, usa datos inventados y acaba siempre en borrador.
- Solo se incluye la captura propia del portfolio anterior, no imágenes de webs de terceros. Las cifras son instantáneas de revisiones anteriores, no mediciones del rediseño.

## Dirección y licencias

Yeso, teja y petróleo sustituyen a negro/lima. Las formas representan funciones: entrada, especialistas, compuerta y bandeja. Hermes es una experiencia; GridEdge usa un corte temporal, Forecast una hoja de auditoría y webx tres salidas de contexto. No hay centro de control, conversación falsa ni métricas en vivo.

Fraunces y Manrope se autohospedan bajo SIL OFL; Three.js y React, MIT. Avisos en `public/licenses/`. Modelos, diagramas y código de interfaz originales.

## Marcadores pendientes

`[Resumen de trayectoria ES]`, `[Career summary EN]`, `[URL de LinkedIn]` / `[LinkedIn URL]`. LinkedIn no es un enlace hasta tener un destino real. Contacto público y GitHub se conservan.
