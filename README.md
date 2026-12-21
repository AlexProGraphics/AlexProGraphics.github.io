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

Node 24 está fijado en `.nvmrc`. No hay hooks de pre-commit. El build pre-renderiza todo el contenido de lectura como HTML; los detalles de los casos funcionan sin JavaScript. El controlador de la demo se hidrata sin pedir servicios externos. ES/EN persiste solo si el navegador permite almacenamiento local.

## Publicación aislada

`npm run release:preview` genera `preview-c/`, artefacto estático que esta rama conserva para servirlo mediante el CDN gratuito [raw.githack.com](https://raw.githack.com/). La URL de entrega utiliza un SHA de commit, no depende de una VM ni de una sesión de Devin. El CDN no ofrece SLA ni garantía de permanencia; mientras el repositorio siga público y el servicio funcione, el commit es accesible anónimamente. Los builds nuevos tienen URL nueva para evitar la caché permanente de los anteriores.

No se modifica `main` ni se fusiona este PR. El workflow de Pages comprueba explícitamente `refs/heads/main` para subir y desplegar artefactos, también en ejecución manual. Un PR solo compila. Los recursos usan rutas relativas para admitir la URL del CDN. La propuesta lleva `noindex,nofollow`; no compite con el sitio de producción.

## Contenido, privacidad y decisiones

- `src/data.ts` conserva íntegros los siete casos públicos y sus dos idiomas: problema, arquitectura, decisiones, evidencia y enlaces.
- Hermes tiene sección propia y es el primer encargo; GridEdge, Forecast Engine y webx son rutas de evidencia de primer nivel.
- La demo usa fixtures locales ficticios. No usa API, IA real, red, envíos, cuentas, telemetría ni código privado. Los pasos avanzan por decisión del visitante, sin esperas ficticias. Siempre se puede saltar al resultado o leer la traza completa.
- Se elimina la propuesta con nota privada, dato posterior al corte o fuente inexistente antes del comprobante. Esto ilustra una política: no ejecuta validadores del sistema real.
- Las fichas tienen enlaces hash estables, detalles nativos y vuelta al expediente. Foco visible y movimiento reducido sin interpolaciones; no se secuestra el scroll.
- La pieza de proceso publica solo la captura del portfolio propio anterior. No se publica ninguna captura de webs ajenas del archivo privado.
- Solo quedan los marcadores de trayectoria ES/EN y URL de LinkedIn, que permanece como texto no interactivo. Email y GitHub conservan los contactos públicos.

## Evidencia que no debe malinterpretarse

Hermes: 178 pruebas en revisión local, 3 omitidas; CI sin red/envíos y sin despliegue al VPS. Forecast Engine: 429 tests, 57 anti-leakage y 81,7 % registrado, no contador en vivo. GridEdge: el 80 % es umbral CI, no cobertura medida. OddsLens: resultado negativo frente a Pinnacle. Frontera: iOS en desarrollo, no disponibilidad en App Store. webx no tiene repositorio público independiente. GSSA 151 es un producto distinto de Hermes.
