# Guía de aprendizaje

## 1. Arrancar y explorar

Ejecuta `npm ci` y `npm run dev`. Abre la URL de Vite. En el explorador selecciona `input`, escribe en la vista previa y observa el evento. Después abre Código para ver la etiqueta que consume el producto.

La demo vive en `apps/docs`. La librería vive en `packages/components`. Una aplicación puede importar la librería sin utilizar esta demo.

## 2. Leer un componente Lit

Abre `packages/components/src/forms.js` y localiza `DsInput`.

```js
static properties = { label: {}, placeholder: {}, value: {}, type: {}, disabled: { type: Boolean } };
```

Lit observa estas propiedades y programa una actualización cuando cambian. `render()` devuelve una plantilla. El punto en `.value` asigna una propiedad del elemento interno. El signo `?` en `?disabled` controla un atributo booleano.

`DsInput` extiende `DsElement`, que extiende `LitElement`. Lit crea el Shadow DOM y aplica `static styles` dentro de él. El navegador mantiene el CSS interno encapsulado. El registro de la etiqueta se encuentra en `packages/components/src/index.js`.

**Ejercicio** Cambia el texto de `placeholder` en el ejemplo de `apps/docs/src/catalog.js`. Abre la vista previa y observa el resultado. Luego localiza dónde se transforma ese valor en el atributo del campo interno.

## 3. Seguir un evento

Al escribir, el evento nativo llega a `onInput`. El componente actualiza `value` y llama a `emit('ds-input', { value })`. La función compartida crea un `CustomEvent` con `bubbles` y `composed` activados.

```js
const input = document.querySelector('ds-input');
input.addEventListener('ds-input', event => {
  console.log(event.detail.value);
});
input.value = 'Ana';
```

Asignar `value` desde JavaScript actualiza el campo. El evento `ds-input` se emite cuando el usuario escribe. Esto permite distinguir la entrada del usuario de una actualización programática.

**Ejercicio** Busca `ds-change` en `DsMultiselect`. Explica qué contiene `event.detail.value` y por qué se crea un array nuevo.

## 4. Entender los slots

Abre `DsCard` en `primitives.js`. El slot llamado `title` recibe el elemento que el consumidor marca con `slot="title"`.

```html
<ds-card>
  <span slot="title">Proyecto Atlas</span>
  Contenido de la tarjeta
</ds-card>
```

El contenido sin nombre se coloca en el slot por defecto. El pie aparece cuando se asigna un elemento al slot `footer`.

**Ejercicio** Añade un botón con `slot="footer"` a la tarjeta de la vista previa en `catalog.js` y observa cómo aparece el pie.

## 5. Seguir un token

Abre los tres JSON de `packages/tokens/src`. El color global `global.color.violet.500` alimenta `semantic.color.action`, que a su vez alimenta `component.button.background`.

`npm run build:tokens` genera `packages/tokens/dist/tokens.css`. Busca `--ds-component-button-background` en el CSS generado y luego en `DsButton`. La variable se hereda desde el documento hasta el Shadow DOM.

**Ejercicio** Cambia el color global en el JSON y vuelve a ejecutar `npm run dev`. Verás el cambio en los botones. Restaura el valor cuando termines.

## 6. Revisar accesibilidad

Selecciona `modal` y abre el diálogo. Usa Tab y Escape. `showModal()` proporciona el comportamiento modal nativo. `DsModal` guarda el elemento que tenía el foco y lo recupera al cerrar.

Selecciona `tabs` y navega con las flechas. `DsTabs` actualiza `aria-selected`, el índice de tabulación y el panel visible. `Home` y `End` llevan a la primera y última pestaña.

**Ejercicio** Recorre el explorador con el teclado. Anota cualquier elemento cuyo foco no se vea claramente. Una revisión con lector de pantalla sigue siendo necesaria para validar una integración real.

## 7. Leer una prueba

Abre `packages/components/test/components.test.js`. La prueba del input crea un componente con `mount`, escucha `ds-input` con `nextEvent` y comprueba el valor del evento. `npm test` ejecuta las pruebas en Chromium mediante Vitest.

Las pruebas visuales están en `visual/explorer.spec.js`. Playwright compara capturas con referencias del mismo sistema operativo. Consulta el README para generar y revisar referencias.

**Ejercicio** Explica qué comprueba la prueba de paginación y qué caso límite añadirías. Una posibilidad es comprobar que el botón Anterior está deshabilitado en la primera página.

## 8. Entender la entrega

Un archivo en `.changeset` describe qué paquetes cambian y el tipo de incremento de versión. Changesets actualiza versiones y changelogs. El workflow de release es manual y necesita un scope de GitHub Packages que controles.

El workflow de preview construye `apps/docs` y publica su salida en GitHub Pages cuando el repositorio está configurado. Las integraciones opcionales están en `packages/integrations` y reciben las dependencias del anfitrión.

**Para explicar en una entrevista** Elige un componente y sigue esta secuencia en pantalla: token, estilo encapsulado, plantilla, evento, prueba y ejemplo de consumo. Así puedes mostrar el recorrido completo de una interacción.
