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
- Hosting inicial descartado: raw.githack / su CDN desde un commit mostró un aviso con publicidad y «Open the page» al navegador anónimo. No se entrega ese enlace como experiencia principal.
- Hosting final elegido: deed.page, build estático publicado mediante su API documentada, plan gratuito, sin registro, gasto o caducidad declarada; independiente de GitHub Pages y esta VM. Chrome incógnito abrió directamente el portfolio. Acepté su pequeña marca gratuita; se reserva espacio para que no tape contacto. No hay SLA gratuito ni promesa de disponibilidad perpetua. El token de publicación se guarda como secreto del bot, nunca en git ni en la web.
- La aplicación no incorpora analítica, pero el hosting sí inyecta Cloudflare Insights al cargar (observado en navegador). La prueba de Hermes no hace peticiones; no se presenta el alojamiento como «sin analítica».
- Metadatos `noindex,nofollow` para no competir con la web vigente; rutas relativas para poder servir en un subdirectorio. No se modifica el dominio de producción.
- Eliminé las dependencias del concepto antiguo que ya no se usan (canvas, motion, Tailwind, iconos y fuentes sans/mono). Se usan React, CSS y SVG propio.

## Marcadores de Alejandro

1. Trayectoria por completar / Career summary to add.
2. LinkedIn por completar / LinkedIn to add. No hay enlace inventado.

## Pendiente de verificar fuera de esta VM

Rendimiento y Safari en un iPhone físico, lector de pantalla real, paginación PDF final, recepción real del correo (no se envía ninguno), disponibilidad futura del hosting y funciones internas de productos privados. La emulación no equivale a una prueba de hardware real.

## Críticas a 1440 y 390

### Pase preliminar — baea879, interrumpido (no cuenta como ronda)

El agente confirmó ES/EN a 1440 y 390 en incógnito y acceso a Hermes. Vio el descendente de «código» demasiado cerca de la siguiente línea y una posible toma a medio movimiento en «verifica». Aumenté el interlineado y retiré la máscara de entrada: animar no debe recortar texto ni siquiera durante el movimiento. El pase se interrumpió para corregir dos hallazgos del PR (idioma en servidor de desarrollo e impresión de fichas cerradas); no se cuenta como ronda terminada.

Las tres rondas completas se registran al ejecutarlas.

### Ronda 1 — c567449, desplegada en deed.page

- Matriz ES/EN a 1440×900 y 390×844, acceso anónimo directo. Siete casos, tres estados, lectura sin JS, teclado móvil, reduced motion y ausencia de overflow comprobados. Sin errores de consola ni peticiones fallidas. Sin envíos: cambiar de estado no generó peticiones.
- Fallo: la marca del proveedor interceptaba GitHub a 390. Corregido moviendo el enlace a la izquierda y añadiendo margen inferior real; se vuelve a comprobar en ronda 2.
- booleanSequence: se explicita la regla antes de pulsar. Grids: `03 ↳` conserva una marca de la línea retirada fuera de la agenda aprobada. 6G: la portada lleva al pliego, no al inicio del reportaje. Quynh: índice de siete casos accesible desde portada. 197: lectura de las tres versiones y enlace directo al caso; hojas estáticas con nombres distintos.
- Se añade la captura real propia de esta ronda como después en el colofón; el antes sigue siendo la web anterior. No se publican capturas de referencia.
- Capturas, informe y grabación se entregaron en el chat. Grabación: https://app.devin.ai/sessions/fa965ddaa95a4c10bd7638d3408f8ff0?testRecording=4cb171fa-bd4b-4142-8ee4-926e615204be .

### Ronda 2 — 43903e3, desplegada en deed.page

- El primer intento se pausó para corregir un hallazgo de accesibilidad y no se contó: el botón de lectura estaba después de las hojas que revelaba; se movió antes y se añadió `aria-controls`.
- La ronda completa posterior recorrió ES/EN a 1440×900 y 390×844. GitHub abrió de forma natural en los cuatro escenarios, sin esquivar la marca. Lectura, retorno, foco y scroll conservados; siete anclas, fichas y fallback sin JS válidos. Sin overflow, texto cortado, errores de consola ni peticiones fallidas.
- booleanSequence y Grids: el motivo aún parecía nota al pie frente al aprobado. Se convierte en comprobante `03 / Motivo conservado`, en tinta y con doble regla, legible también sin color. 197: títulos distintos por versión para reconocer las hojas. 6G: se mantiene comprobante ancho en móvil. Quynh: contacto e índice ya directos, sin añadir navegación redundante.
- Se documentan las dos críticas y cambios concretos en el cuaderno público, además del registro de entrega. Capturas propias; no se publica material de las referencias.
- Grabación: https://app.devin.ai/sessions/fa965ddaa95a4c10bd7638d3408f8ff0?testRecording=b9393b03-32f7-49b3-a543-89ef0cff78d0 .

### Ronda 3 — 8d9052b, desplegada en deed.page

- Tercer recorrido completo ES/EN de portada a contacto, 1440×900 y 390×844, fuentes asentadas. Comprobante 03 alineado en los cuatro escenarios y distinguible en gris; sin repetir contenido privado. Nada enviado. Lectura, foco, reduced motion y fallback sin JS conservados.
- booleanSequence: regla visible y mismo número de principio a fin. Grids: doble filete separa agenda de rastro. 6G: comprobante ancho, pliego propio móvil. 197: títulos distinguen las versiones. Quynh: faltaba acceso al índice desde la primera pantalla móvil; se añadió junto a Hermes y se pidió comprobación dirigida posterior.
- La marca gratuita aún puede pasar sobre un destacado al cargar la portada o sobre el diagrama durante el scroll; el contenido se despeja al desplazar. No intercepta Contacto/GitHub ni tapa los avisos o el comprobante en las llegadas naturales. No se oculta la marca ni se paga por retirarla.
- Se conservan los marcadores de trayectoria y LinkedIn: están requeridos por el contrato de contenido y se deben rellenar con datos de Alejandro antes de tratar la web como versión definitiva. No inventar ni reemplazar por un enlace supuesto.
- Grabación final de la prueba, 39 s: https://app.devin.ai/sessions/fa965ddaa95a4c10bd7638d3408f8ff0?testRecording=b04f50b0-16bb-4a06-98e8-6bcb5d128a04 .
