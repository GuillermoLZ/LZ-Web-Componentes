# Forma · Design System Lab

Laboratorio de un sistema de diseño con 25 Web Components en Lit. Incluye un explorador interactivo en español, tokens generados con Style Dictionary, pruebas en navegador y configuración de entrega con Changesets y GitHub Actions.

## Empezar

Requisitos: Node.js 22.12 o posterior y npm.

```bash
npm ci
npm run dev
```

Abre la dirección que imprime Vite. El comando genera primero las variables CSS. En el explorador puedes seleccionar un componente, interactuar con él y abrir la pestaña Código para ver su uso.

Para estudiar el código paso a paso, sigue [la guía de aprendizaje](docs/guia-de-aprendizaje.md).

## Mapa del proyecto

| Carpeta | Función |
| --- | --- |
| `packages/components/src` | Clases Lit, estilos encapsulados, eventos y registro de elementos. |
| `packages/tokens/src` | Tokens globales, semánticos y de componente en JSON. |
| `packages/integrations/src` | Adaptadores opcionales para Froala y un reproductor de video. |
| `apps/docs` | Explorador, ejemplos, ficha de API y guía de estudio. |
| `packages/components/test` | Pruebas de comportamiento con Vitest en navegador. |
| `visual` | Comparaciones de capturas con Playwright. |
| `.changeset` y `.github/workflows` | Versiones, publicación y preview. |

## Recorrido para entender un componente

1. Abre `packages/components/src/primitives.js` y busca `DsButton`. La clase extiende `DsElement`, que a su vez extiende `LitElement`.
2. `static properties` declara las propiedades reactivas. `reflect: true` sincroniza el atributo HTML con la propiedad.
3. `render()` devuelve una plantilla `html` de Lit. El botón interno es un control nativo y el slot recibe el texto del consumidor.
4. `static styles` define CSS dentro del Shadow DOM. El fondo usa `--ds-component-button-background`.
5. En `packages/components/src/index.js` se registra la etiqueta con `customElements.define` mediante la función `define`.

```html
<ds-button variant="secondary">Cancelar</ds-button>
```

Importa `@ds-lab/components` para registrar las etiquetas e incluye `@ds-lab/tokens/css` desde el punto de entrada de tu aplicación. Los ejemplos locales ya hacen ambas importaciones.

## Eventos y propiedades

Los eventos de dominio llevan `bubbles: true` y `composed: true` para que lleguen al consumidor fuera del Shadow DOM. Por ejemplo, `DsInput` lee el campo interno y emite `ds-input`.

```js
import '@ds-lab/components';
import '@ds-lab/tokens/css';

const input = document.querySelector('ds-input');
input.addEventListener('ds-input', event => {
  console.log(event.detail.value);
});

const select = document.querySelector('ds-select');
select.options = [
  { value: 'design', label: 'Diseño' },
  { value: 'dev', label: 'Desarrollo' },
];
select.value = 'dev';
```

Los arrays se asignan como propiedades JavaScript. Para provocar una actualización reactiva, asigna un array nuevo cuando cambie su contenido. Los controles actuales no implementan `ElementInternals` ni participación automática en formularios externos. Para un producto que lo requiera, habría que añadir esa integración.

## Tokens

Los tres niveles aparecen en `packages/tokens/src`.

1. `global.color.violet.500` guarda el color base.
2. `semantic.color.action` referencia ese color según su propósito.
3. `component.button.background` referencia el token semántico.

`npm run build:tokens` genera `packages/tokens/dist/tokens.css` con referencias CSS conservadas. Las propiedades personalizadas se heredan a través del Shadow DOM. Puedes cambiar el token de un componente desde su contenedor.

```css
.zona-especial {
  --ds-component-button-background: #166c60;
}
```

## Accesibilidad

Los componentes utilizan elementos nativos cuando existen. Los campos tienen etiquetas, la tabla usa encabezados, las pestañas admiten flechas y el diálogo usa `showModal()`. Prueba también con teclado, lector de pantalla y ampliación. Las pruebas automatizadas incluidas cubren comportamientos concretos y una revisión completa de accesibilidad requiere evaluación adicional.

## Pruebas y regresión visual

```bash
npx playwright install chromium
npm test
npm run build
```

Vitest ejecuta pruebas de botones, eventos, paginación, diálogo, pestañas y ordenación en Chromium. Para la regresión visual se eligió Playwright porque permite capturas y pruebas de interacción en el mismo entorno.

Las referencias visuales dependen del sistema operativo y de las fuentes. Genera y revisa las del entorno de destino antes de comparar.

```bash
npm run test:visual -- --update-snapshots
npm run test:visual
```

Revisa las imágenes generadas en `visual/explorer.spec.js-snapshots` y añádelas al repositorio. Para CI se necesitan referencias generadas en Linux. Una actualización de referencias debe revisarse como un cambio de diseño.

El workflow **Generar referencias visuales** produce un artefacto con las capturas de Linux. Descárgalo, revisa las imágenes y añade los archivos `*-linux.png` a esa carpeta. Hasta entonces, el workflow de calidad informa que la comparación visual de Linux está pendiente.

## Integraciones

`ds-rich-text` recibe el constructor de Froala en `editorConstructor` y opciones en `config`. Emite `ds-content` cuando cambia el contenido. Froala y su licencia deben proporcionarse desde la aplicación anfitriona. Carga sus estilos según las instrucciones del proveedor y revisa su compatibilidad con Shadow DOM antes de usarlo en producción. Sanitiza el HTML en el límite de confianza del servidor.

`ds-video-player` ofrece controles de video nativos, acepta `src`, `poster` y `captions`, y emite `ds-video-event`. Para integrar un proveedor externo, asigna `playerFactory`, una función que recibe el elemento `video` y devuelve un objeto con `destroy()`. El adaptador libera la instancia al desconectarse. Los medios y subtítulos deben aportarse desde la aplicación.

```js
import '@ds-lab/integrations';

const editor = document.querySelector('ds-rich-text');
editor.editorConstructor = FroalaEditor; // Constructor cargado por la aplicación
editor.config = { toolbarButtons: ['bold', 'italic'] };
editor.addEventListener('ds-content', event => console.log(event.detail.value));
```

## Versiones y entrega

```bash
npm run changeset
npm run version-packages
```

Changesets registra el cambio, calcula la versión y actualiza los changelogs. El workflow `release.yml` se ejecuta manualmente y usa GitHub Packages. Antes de publicar, sustituye el scope de ejemplo `@ds-lab` por el de tu usuario u organización en los nombres, importaciones y changesets. Actualiza el lockfile y configura permisos de escritura de paquetes y pull requests en GitHub Actions. El proyecto no se ha publicado.

El workflow `preview.yml` construye el explorador y prepara su despliegue en GitHub Pages. En el repositorio selecciona GitHub Actions como fuente de Pages. La base de Vite se configura con el nombre del repositorio.

## Preparar una entrevista

- Explica cómo una propiedad reactiva provoca un nuevo render de Lit.
- Muestra un slot de `ds-card` y un evento de `ds-input` desde la consola.
- Cambia un token de componente y observa cómo se actualiza el botón.
- Abre `ds-modal`, pulsa Escape y comprueba el retorno del foco.
- Describe una prueba de comportamiento y una captura visual.
- Explica qué necesita el proyecto para publicar un paquete y revisar una nueva versión.

La colección es una base de demostración. Las integraciones requieren proveedores y configuración reales. El wrapper de React queda fuera de esta versión y puede añadirse con `@lit/react` cuando exista esa necesidad.
