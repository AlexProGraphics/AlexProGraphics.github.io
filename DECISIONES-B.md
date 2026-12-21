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
- Hosting de comparación elegido: build estático versionado en `preview/`, servido por raw.githack / su CDN desde la rama o un commit. Servicio gratuito sin cuenta ni claves; no usa GitHub Pages ni depende de esta VM. Su documentación declara caché CDN permanente por URL y ausencia de SLA. El navegador anónimo mostró un aviso externo con publicidad y «Open the page» antes de abrir el portfolio, sin registro; esa fricción se comunica y no se oculta. No se promete disponibilidad perpetua ni se recomienda como hosting de producción definitivo.
- Metadatos `noindex,nofollow` para no competir con la web vigente; rutas relativas para poder servir en un subdirectorio. No se modifica el dominio de producción.
- Eliminé las dependencias del concepto antiguo que ya no se usan (canvas, motion, Tailwind, iconos y fuentes sans/mono). Se usan React, CSS y SVG propio.

## Marcadores de Alejandro

1. Trayectoria por completar / Career summary to add.
2. LinkedIn por completar / LinkedIn to add. No hay enlace inventado.

## Pendiente de verificar fuera de esta VM

Rendimiento y Safari en un iPhone físico, recepción real del correo (no se envía ninguno), disponibilidad futura del CDN y funciones internas de productos privados. La emulación no equivale a una prueba de hardware real.

## Críticas a 1440 y 390

### Pase preliminar — baea879, interrumpido (no cuenta como ronda)

El agente confirmó ES/EN a 1440 y 390 en incógnito y acceso a Hermes. Vio el descendente de «código» demasiado cerca de la siguiente línea y una posible toma a medio movimiento en «verifica». Aumenté el interlineado y retiré la máscara de entrada: animar no debe recortar texto ni siquiera durante el movimiento. El pase se interrumpió para corregir dos hallazgos del PR (idioma en servidor de desarrollo e impresión de fichas cerradas); no se cuenta como ronda terminada.

Las tres rondas completas se registran al ejecutarlas.
