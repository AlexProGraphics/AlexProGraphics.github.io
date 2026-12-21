# B · Editorial en movimiento

## Decisiones de construcción

- Rama alternativa `redesign-b-editorial`. No fusionar. `main` y GitHub Pages son producción; la subida de artefactos Pages y su despliegue exigen explícitamente `refs/heads/main`, incluso en ejecución manual.
- Concepto aprobado: prueba de imprenta, papel cálido, tinta marrón y rojo corrector, reportaje ciruela. Bodoni Moda para titulares y Source Serif 4 para lectura, alojadas localmente bajo SIL OFL. Ninguna fuente, foto o captura de terceros se solicita en runtime.
- Portada con rol, sistemas IA y contacto legibles desde el inicio. Hermes tiene un reportaje y una interacción propios; GridEdge, Forecast y webx aparecen ya en el índice de portada. GSSA, OddsLens y Frontera conservan ficha completa.
- Siete fichas nativas `details`, no modales: todas sus arquitecturas, decisiones y evidencias se conservan en ES/EN. Los casos y las tres versiones de la prueba se prerenderizan como HTML: funcionan sin JavaScript.
- ES e inglés tienen documentos estáticos propios (`index.html`, `en.html`). No hay dependencia de localStorage, cuenta, permisos o un traductor remoto.
- La corrección es un ejemplo guionizado ficticio, no un agente en vivo. No hay API, envío, texto libre, analítica ni conexiones a los proyectos privados. Los tres botones permiten comparar las versiones sin esperas, arrastres o scroll secuestrado.
- El borrador final conserva por escrito el motivo de la exclusión. En móvil la nota aparece bajo la línea; no se miniaturiza un pliego horizontal. Reduced motion desactiva animación y scroll suave; el contenido nunca depende de una transición.
- Preservé la atribución de Hermes Agent a Nous Research. Los números son snapshots de la revisión existente, no mediciones nuevas ni métricas de calidad del LLM; OddsLens mantiene su resultado negativo. Código privado no se enlaza como si fuera público.
- Solo se extrae del zip privado la captura del portfolio propio `antes-1440-inicio.jpg`. No se incorpora el zip, logs ni capturas ajenas. La pieza pública distingue investigación recibida, concepto y decisiones reales de esta construcción.
- Hosting de comparación elegido: build estático versionado en `preview/`, servido por raw.githack / su CDN desde la rama o un commit. Servicio gratuito sin cuenta ni claves; no usa GitHub Pages ni depende de esta VM. Su documentación declara caché CDN permanente por URL y ausencia de SLA. No se promete disponibilidad perpetua ni se recomienda como hosting de producción definitivo.
- Metadatos `noindex,nofollow` para no competir con la web vigente; rutas relativas para poder servir en un subdirectorio. No se modifica el dominio de producción.
- Eliminé las dependencias del concepto antiguo que ya no se usan (canvas, motion, Tailwind, iconos y fuentes sans/mono). Se usan React, CSS y SVG propio.

## Marcadores de Alejandro

1. Trayectoria por completar / Career summary to add.
2. LinkedIn por completar / LinkedIn to add. No hay enlace inventado.

## Pendiente de verificar fuera de esta VM

Rendimiento y Safari en un iPhone físico, recepción real del correo (no se envía ninguno), disponibilidad futura del CDN y funciones internas de productos privados. La emulación no equivale a una prueba de hardware real.

## Críticas a 1440 y 390

Se registran después de cada recorrido desplegado; no se presentan como realizadas antes de ejecutarlas.
