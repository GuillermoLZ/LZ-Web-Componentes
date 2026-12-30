import { html, css, nothing } from 'lit';
import { DsElement, sharedStyles } from './base.js';

const navStyles = css`
  :host { display: block; }
  button { border: 1px solid var(--ds-semantic-color-border, #cdd3e0); border-radius: 8px; background: white; color: inherit; padding: 7px 12px; }
  button[aria-current], button[aria-selected="true"] { background: #eeebff; color: #4836b3; border-color: #6354df; }
  .row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
`;

export class DsPagination extends DsElement {
  static properties = { page: { type: Number }, total: { type: Number } };
  static styles = [sharedStyles, navStyles];
  constructor() { super(); this.page = 1; this.total = 1; }
  go(page) {
    if (page < 1 || page > this.total || page === this.page) return;
    this.page = page;
    this.emit('ds-page', { page });
  }
  render() {
    return html`<nav class="row" aria-label="Paginación"><button ?disabled=${this.page <= 1} @click=${() => this.go(this.page - 1)}>Anterior</button><span aria-live="polite">${this.page} / ${this.total}</span><button ?disabled=${this.page >= this.total} @click=${() => this.go(this.page + 1)}>Siguiente</button></nav>`;
  }
}

export class DsStepper extends DsElement {
  static properties = { steps: { attribute: false }, current: { type: Number } };
  static styles = [sharedStyles, css`
    :host { display: block; }
    ol { display: flex; gap: 12px; list-style: none; margin: 0; padding: 0; flex-wrap: wrap; }
    li { display: flex; align-items: center; gap: 6px; color: #526079; }
    span { display: grid; place-items: center; width: 27px; height: 27px; border-radius: 50%; background: #e8eaf2; }
    li[aria-current] { color: #4836b3; font-weight: 700; }
    li[aria-current] span { background: #6354df; color: white; }
  `];
  constructor() { super(); this.steps = []; this.current = 0; }
  render() { return html`<ol aria-label="Progreso">${this.steps.map((step, i) => html`<li aria-current=${i === this.current ? 'step' : nothing}><span>${i + 1}</span>${step}</li>`)}</ol>`; }
}

export class DsBreadcrumbs extends DsElement {
  static properties = { items: { attribute: false } };
  static styles = [sharedStyles, css`
    ol { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0; padding: 0; }
    li + li::before { content: '/'; color: #65718a; margin-right: 8px; }
    a { color: #4836b3; } [aria-current] { font-weight: 650; }
  `];
  constructor() { super(); this.items = []; }
  render() { return html`<nav aria-label="Ruta de navegación"><ol>${this.items.map((item, i) => html`<li>${i === this.items.length - 1 ? html`<span aria-current="page">${item.label}</span>` : html`<a href=${item.href || '#'}>${item.label}</a>`}</li>`)}</ol></nav>`; }
}

export class DsTabs extends DsElement {
  static properties = { items: { attribute: false }, active: { type: Number } };
  static styles = [sharedStyles, navStyles, css`section { padding: 14px 0; }`];
  constructor() { super(); this.items = []; this.active = 0; }
  async activate(index, focus = false) {
    this.active = index;
    this.emit('ds-tab', { index });
    if (focus) { await this.updateComplete; this.renderRoot.querySelector(`#tab-${index}`)?.focus(); }
  }
  onKey(event) {
    const count = this.items.length;
    if (!count) return;
    const next = { ArrowRight: (this.active + 1) % count, ArrowLeft: (this.active + count - 1) % count, Home: 0, End: count - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.activate(next, true);
  }
  render() { return html`<div class="row" role="tablist" aria-label="Secciones" @keydown=${this.onKey}>${this.items.map((item, i) => html`<button id=${`tab-${i}`} role="tab" aria-controls=${`panel-${i}`} aria-selected=${i === this.active} tabindex=${i === this.active ? 0 : -1} @click=${() => this.activate(i)}>${item.label}</button>`)}</div>${this.items.map((item, i) => html`<section id=${`panel-${i}`} role="tabpanel" aria-labelledby=${`tab-${i}`} ?hidden=${i !== this.active} tabindex="0">${item.content}</section>`)}`; }
}

export class DsAccordion extends DsElement {
  static properties = { heading: {} };
  static styles = [sharedStyles, css`
    details { border: 1px solid var(--ds-semantic-color-border, #cdd3e0); border-radius: 10px; padding: 12px; }
    summary { cursor: pointer; font-weight: 650; } section { padding: 12px 0 0; }
  `];
  render() { return html`<details><summary>${this.heading || 'Detalles'}</summary><section><slot></slot></section></details>`; }
}
