import { LitElement, html, svg } from 'lit';
import '@ds-lab/tokens/css';
import '@ds-lab/components';
import { catalog, groups } from './catalog.js';
import './styles.css';

const paths = {
  layers: 'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  sliders: 'M4 6h16M4 12h16M4 18h16M8 3v6M15 9v6M10 15v6',
  compass: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM16 8l-2 6-6 2 2-6 6-2Z',
  box: 'm12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10',
  message: 'M4 4h16v12H9l-5 4V4Z',
  palette: 'M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 1-4 2 2 0 0 1 1-4h2a3 3 0 0 0 3-3c0-4-4-7-9-7ZM7 11h.01M10 7h.01M15 7h.01M18 10h.01',
  book: 'M4 4h7a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4V4ZM14 7a3 3 0 0 1 3-3h4v14h-3a4 4 0 0 0-4 3',
  search: 'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM15 15l6 6',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  check: 'm4 12 5 5L20 6',
  copy: 'M8 8h12v13H8zM4 16V3h12',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  accessibility: 'M12 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4 8l8 2 8-2M12 10v5m0 0-5 7m5-7 5 7',
};
const icon = (name, size = 20) => svg`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${paths[name] || paths.box}></path></svg>`;
const groupIcons = { Controles: 'sliders', Navegación: 'compass', Información: 'box', Feedback: 'message' };

class FormaStudio extends LitElement {
  static properties = { view: { state: true }, selected: { state: true }, group: { state: true }, query: { state: true }, tab: { state: true }, copied: { state: true }, notice: { state: true } };
  constructor() {
    super();
    this.view = 'explorer'; this.selected = catalog[0]; this.group = 'Todos'; this.query = ''; this.tab = 'preview'; this.copied = false; this.notice = '';
  }
  createRenderRoot() { return this; }
  navigate(view, group = 'Todos') {
    this.view = view; this.group = group; this.query = ''; this.tab = 'preview';
    if (view === 'explorer' && group !== 'Todos') this.selected = catalog.find(item => item.group === group);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  async choose(item) {
    this.selected = item; this.tab = 'preview'; this.notice = ''; this.view = 'explorer';
    await this.updateComplete;
    this.querySelector('#preview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  async focusSearch() {
    if (this.view !== 'explorer') this.navigate('explorer');
    await this.updateComplete;
    const input = this.querySelector('#catalog-search');
    input?.scrollIntoView({ behavior: 'smooth', block: 'center' }); input?.focus({ preventScroll: true });
  }
  async copyCode() {
    try { await navigator.clipboard.writeText(this.selected.code); this.copied = true; }
    catch { this.copied = false; this.notice = 'No se pudo copiar. Selecciona el código para copiarlo.'; }
    clearTimeout(this.copyTimer); this.copyTimer = setTimeout(() => { this.copied = false; }, 2200);
  }
  report(event) {
    const detail = event.detail;
    this.notice = `${event.type}${detail && Object.keys(detail).length ? ` · ${JSON.stringify(detail, (key, value) => value instanceof File ? value.name : value)}` : ''}`;
  }
  onStageClick(event) {
    if (this.selected.name !== 'button') return;
    const button = event.composedPath().find(node => node instanceof HTMLElement && node.localName === 'ds-button');
    if (button) this.notice = `Acción · ${button.textContent.trim()}`;
  }
  navButton(label, symbol, view, group = 'Todos') {
    const active = this.view === view && (view !== 'explorer' || this.group === group);
    return html`<button class="side-link ${active ? 'active' : ''}" aria-current=${active ? 'page' : 'false'} @click=${() => this.navigate(view, group)}>${icon(symbol, 19)}<span>${label}</span>${view === 'explorer' && group !== 'Todos' ? html`<small>${catalog.filter(item => item.group === group).length}</small>` : ''}</button>`;
  }
  sidebar() {
    return html`<aside class="sidebar"><button class="brand" @click=${() => this.navigate('explorer')}><span class="brand-icon">${icon('layers', 25)}</span><span><strong>Forma</strong><small>Design System Lab</small></span></button>
      <div class="side-section"><div class="side-label">WORKSPACE</div>${this.navButton('Explorador', 'grid', 'explorer')}</div>
      <div class="side-section"><div class="side-label">COMPONENTES</div>${groups.map(group => this.navButton(group, groupIcons[group], 'explorer', group))}</div>
      <div class="side-section"><div class="side-label">RECURSOS</div>${this.navButton('Design tokens', 'palette', 'tokens')}${this.navButton('Guía de estudio', 'book', 'guide')}</div>
      <div class="side-footer"><span class="status-dot"></span><span>Lit 3 <small>·</small> Web Components</span></div></aside>`;
  }
  hero() {
    return html`<section class="hero" id="inicio"><div class="hero-copy"><div class="kicker"><span class="kicker-line"></span> DESIGN SYSTEM</div><h1>Component explorer</h1><p>Explora, prueba y consulta la API de una librería de componentes construida con Lit.</p><div class="hero-tags"><span>${icon('box', 15)} 25 componentes</span><span>${icon('layers', 15)} Shadow DOM</span><span>${icon('check', 15)} Tokens CSS</span></div></div>
      <div class="hero-graphic" aria-hidden="true"><div class="graphic-grid"></div><div class="cube cube-back"></div><div class="cube cube-front">${icon('layers', 41)}</div><div class="graphic-orb"></div></div></section>`;
  }
  preview() {
    const item = this.selected;
    return html`<section class="detail" id="preview"><div class="detail-main"><div class="detail-heading"><div><div class="overline">COMPONENTE ACTUAL</div><h2>${item.name}</h2></div><code class="tag">&lt;${item.tag}&gt;</code></div>
      <div class="tabs" role="group" aria-label="Vista del componente"><button class=${this.tab === 'preview' ? 'chosen' : ''} @click=${() => { this.tab = 'preview'; }}>${icon('eye', 17)} Vista previa</button><button class=${this.tab === 'code' ? 'chosen' : ''} @click=${() => { this.tab = 'code'; }}>${icon('code', 17)} Código</button></div>
      ${this.tab === 'preview' ? html`<div class="stage" @click=${this.onStageClick} @ds-input=${this.report} @ds-change=${this.report} @ds-page=${this.report} @ds-tab=${this.report} @ds-sort=${this.report} @ds-send=${this.report} @ds-files=${this.report} @ds-close=${this.report}><div class="stage-content">${item.preview()}</div></div>` : html`<div class="code-stage"><button class="copy" @click=${this.copyCode}>${icon(this.copied ? 'check' : 'copy', 15)} ${this.copied ? 'Copiado' : 'Copiar'}</button><pre><code>${item.code}</code></pre></div>`}
      <div class="event-line" aria-live="polite">${this.notice || 'Interactúa con el componente para explorar su comportamiento.'}</div></div>
      <aside class="api"><div class="overline">FICHA TÉCNICA</div><p>${item.description}</p><div class="api-row"><span>${icon('code', 17)} API pública</span><strong>${item.api}</strong></div><div class="api-row"><span>${icon('accessibility', 17)} Accesibilidad</span><strong>${item.accessibility}</strong></div><div class="api-row"><span>${icon('layers', 17)} Categoría</span><strong>${item.group}</strong></div></aside></section>`;
  }
  gallery() {
    const filtered = catalog.filter(item => (this.group === 'Todos' || item.group === this.group) && `${item.name} ${item.group} ${item.description}`.toLowerCase().includes(this.query.toLowerCase().trim()));
    return html`<section class="gallery" id="catalogo"><div class="gallery-heading"><div><div class="overline">BIBLIOTECA</div><h2>Catálogo</h2></div><label class="search-box">${icon('search', 18)}<input id="catalog-search" type="search" placeholder="Buscar componente" .value=${this.query} @input=${event => { this.query = event.target.value; }}></label></div>
      <div class="filters" aria-label="Filtrar por categoría">${['Todos', ...groups].map(group => html`<button class=${this.group === group ? 'selected' : ''} @click=${() => { this.group = group; }}>${group}</button>`)}</div>
      <div class="catalog-grid">${filtered.map(item => html`<button class="catalog-card ${this.selected === item ? 'selected-card' : ''}" @click=${() => this.choose(item)}><span class="catalog-icon">${icon(groupIcons[item.group], 20)}</span><span class="catalog-text"><strong>${item.name}</strong><small>${item.tag}</small></span><span class="card-arrow">${icon('arrow', 16)}</span></button>`)}</div>
      ${filtered.length ? '' : html`<p class="empty">No hay componentes que coincidan con la búsqueda.</p>`}</section>`;
  }
  tokens() {
    const colors = [['Global', '--ds-global-color-violet-500', 'Valor base de la paleta.'], ['Semántico', '--ds-semantic-color-action', 'Expresa la intención de una acción.'], ['Componente', '--ds-component-button-background', 'Personaliza el fondo del botón.']];
    return html`<section class="resource"><div class="overline">FOUNDATIONS</div><h1>Design tokens</h1><p>Style Dictionary convierte los valores JSON en variables CSS. Cada nivel referencia al anterior para mantener una identidad coherente.</p><div class="token-grid">${colors.map(([title, token, description]) => html`<article class="token-card"><div class="swatch" style=${`background: var(${token}, #6354df)`}></div><h3>${title}</h3><code>${token}</code><p>${description}</p></article>`)}</div><h2>Cadena de referencias</h2><pre>global.color.violet.500\n  → semantic.color.action\n    → component.button.background</pre><p>Las variables CSS se heredan a través del Shadow DOM. El botón consume su token de componente con un valor de respaldo.</p></section>`;
  }
  guide() {
    return html`<section class="resource"><div class="overline">APRENDIZAJE</div><h1>Guía de estudio</h1><p>Recorre la implementación desde el valor de diseño hasta la interacción en el navegador.</p>
      ${[['1', 'Tokens', 'Los JSON de packages/tokens/src definen valores globales, semánticos y de componente. El build genera variables CSS.'], ['2', 'Lit y Shadow DOM', 'Cada clase extiende LitElement. render() describe la interfaz y las propiedades reactivas programan actualizaciones. Los estilos quedan encapsulados.'], ['3', 'Slots y eventos', 'Los slots reciben contenido del consumidor. Los eventos con bubbles y composed atraviesan el límite del Shadow DOM.'], ['4', 'Accesibilidad', 'Usa controles nativos, etiquetas y foco visible. En tabs prueba las flechas y en el modal prueba Escape.'], ['5', 'Calidad y entrega', 'Vitest ejecuta pruebas en navegador. Playwright compara capturas y Changesets prepara versiones y notas de cambios.']].map(([n, title, text]) => html`<article class="lesson"><span>${n}</span><div><h3>${title}</h3><p>${text}</p></div></article>`)}
      <button class="primary-action" @click=${() => this.navigate('explorer')}>Abrir explorador ${icon('arrow', 17)}</button></section>`;
  }
  render() {
    return html`<div class="shell">${this.sidebar()}<main class="workspace"><header class="topbar"><div class="breadcrumb"><span>Workspace</span><b>/</b><strong>${this.view === 'explorer' ? 'Explorador' : this.view === 'tokens' ? 'Design tokens' : 'Guía de estudio'}</strong></div><div class="top-actions"><button class="search-trigger" @click=${this.focusSearch}>${icon('search', 17)}<span>Buscar</span></button><span class="version">v0.1.0</span></div></header>
      <div class="page">${this.view === 'explorer' ? html`${this.hero()}${this.preview()}${this.gallery()}` : this.view === 'tokens' ? this.tokens() : this.guide()}</div></main></div>`;
  }
}

customElements.define('forma-studio', FormaStudio);
