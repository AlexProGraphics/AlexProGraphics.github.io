# Propuesta C · La web se usa

Rediseño bilingüe del portfolio de Alejandro Muñoz de la Morena. Una mesa de encargos guionizados conecta cada necesidad con evidencia de sus siete proyectos. Amarillo ficha, tinta azul, Bricolage Grotesque y Atkinson Hyperlegible (OFL, autoalojadas).

## Desarrollo

```sh
nvm use
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Node 24 está fijado en `.nvmrc`. No hay hooks de pre-commit. El build pre-renderiza `index.html` (ES) y `en.html` (EN); los siete casos y los tres guiones funcionan sin JavaScript. En ese modo se ocultan los controles inertes. El controlador de la demo se hidrata sin pedir servicios externos. ES/EN persiste solo si el navegador permite almacenamiento local.

## Publicación aislada

Preview: **https://alejandro-la-web-se-usa.deed.page/**. Publicado en el plan gratuito de [deed.page](https://deed.page/) como archivos estáticos, sin cuenta, sin gasto y sin caducidad solicitada (`permanent: true` en la respuesta). No depende de la VM ni de una sesión de Devin. El proveedor no garantiza permanencia ni SLA en el plan gratuito y añade una marca fija que puede solapar texto durante el scroll. No se ha ocultado la marca. El alojamiento también añade su propia analítica; la demo no envía encargos ni recoge telemetría de sus controles.

Se descartaron `raw.githack.com` y `rawcdn.githack.com`: devuelven 200 a curl, pero anteponen un aviso antipishing publicitario en una primera navegación de Chrome. La URL final se comprobó en contextos anónimos limpios a 1440 y 390 px.

Para empaquetar una actualización:

```sh
npm run build
tar -C dist -czf portfolio-c.tar.gz .
```

La API documentada de deed.page acepta el tar.gz mediante `PUT /v1/sites?slug=alejandro-la-web-se-usa` con `Content-Type: application/gzip` y el token de mantenimiento en `Authorization: Bearer`. El token está guardado como secreto del bot, nunca en el repositorio, HTML ni JavaScript. Actualizar el mismo slug conserva la URL. No activar expiración, galería pública ni funciones de pago.

No se modifica `main` ni se fusiona este PR. El workflow de Pages comprueba explícitamente `refs/heads/main` para subir y desplegar artefactos, también en ejecución manual. Un PR solo compila. Los recursos usan rutas relativas. La propuesta lleva `noindex,nofollow`; no compite con el sitio de producción.

## Contenido, privacidad y decisiones

- `src/data.ts` conserva íntegros los siete casos públicos y sus dos idiomas: problema, arquitectura, decisiones, evidencia y enlaces.
- Hermes tiene sección propia y es el primer encargo; GridEdge, Forecast Engine y webx son rutas de evidencia de primer nivel.
- La demo usa fixtures locales ficticios. No usa API de negocio, IA real, envíos, cuentas ni código privado. Los pasos avanzan por decisión del visitante, sin esperas ficticias. Leer el resultado es una ruta aparte: no avanza la verificación ni crea un comprobante.
- Se elimina la propuesta con nota privada, dato posterior al corte o fuente inexistente antes del comprobante. Esto ilustra una política: no ejecuta validadores del sistema real.
- Las fichas tienen enlaces hash estables, detalles nativos y vuelta al expediente. Foco visible y movimiento reducido sin interpolaciones; no se secuestra el scroll.
- La pieza de proceso publica solo la captura del portfolio propio anterior. No se publica ninguna captura de webs ajenas del archivo privado.
- Solo quedan los marcadores de trayectoria ES/EN y URL de LinkedIn, que permanece como texto no interactivo. Email y GitHub conservan los contactos públicos.

## Verificación

Tres rondas de crítica sobre el despliegue a 1440 y 390 px, comparadas con booleanSequence, Grids, 6G Studio, Quynh Folio y 197 Historias. Los cambios fueron contraste del guion, marca retenido/retirado, encuadre móvil con fase visible, separación lectura/verificación y retorno de foco al cerrar el comprobante. Se recorrieron los tres encargos en ES/EN a ambos tamaños; la última revisión repitió Hermes y los comportamientos modificados. Se comprobó la lectura sin JS, impresión de casos cerrados, fragmentos malformados, teclado y movimiento reducido. No se probó Safari, lector de pantalla, móvil físico ni fluidez en hardware móvil real. Las comparaciones usan el dossier de investigación, no una segunda auditoría de los cinco sitios ajenos.

## Evidencia que no debe malinterpretarse

Hermes: 178 pruebas en revisión local, 3 omitidas; CI sin red/envíos y sin despliegue al VPS. Forecast Engine: 429 tests, 57 anti-leakage y 81,7 % registrado, no contador en vivo. GridEdge: el 80 % es umbral CI, no cobertura medida. OddsLens: resultado negativo frente a Pinnacle. Frontera: iOS en desarrollo, no disponibilidad en App Store. webx no tiene repositorio público independiente. GSSA 151 es un producto distinto de Hermes.
