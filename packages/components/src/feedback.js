import { html, css } from 'lit';
import { DsElement, sharedStyles } from './base.js';

export class DsModal extends DsElement {
  static properties = { heading: {} };
  static styles = [sharedStyles, css`
    dialog { width: min(440px, calc(100vw - 32px)); border: 1px solid #cdd3e0; border-radius: 18px; padding: 22px; color: inherit; box-shadow: 0 16px 60px #19243a33; }
    dialog::backdrop { background: #19243a77; }
    header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
    h2 { margin: 0; font-size: 21px; } button { border: 0; border-radius: 8px; padding: 6px 10px; background: #eeebff; color: #4836b3; }
  `];
  async open() {
    await this.updateComplete;
    const dialog = this.renderRoot.querySelector('dialog');
    if (!dialog.open) { this.previousFocus = document.activeElement; dialog.showModal(); }
  }
  close() { this.renderRoot.querySelector('dialog')?.close(); }
  onClose() { this.previousFocus?.focus(); this.emit('ds-close'); }
  render() { return html`<dialog aria-labelledby="title" @close=${this.onClose}><header><h2 id="title">${this.heading || 'Ventana'}</h2><button aria-label="Cerrar" @click=${this.close}>×</button></header><slot></slot></dialog>`; }
}

export class DsToast extends DsElement {
  static properties = { message: {}, visible: { type: Boolean } };
  static styles = [sharedStyles, css`
    :host { display: block; }
    .toast { display: flex; align-items: center; justify-content: space-between; gap: 12px; background: #252044; color: white; border-radius: 10px; padding: 12px; }
    button { background: transparent; border: 1px solid #ffffff77; border-radius: 6px; color: white; }
  `];
  show(message, duration = 4000) {
    clearTimeout(this.timer);
    this.message = message;
    this.visible = true;
    if (duration > 0) this.timer = setTimeout(() => this.hide(), duration);
  }
  hide() { clearTimeout(this.timer); this.visible = false; }
  disconnectedCallback() { super.disconnectedCallback(); clearTimeout(this.timer); }
  render() { return html`<div role="status" aria-live="polite">${this.visible ? html`<div class="toast"><span>${this.message}</span><button aria-label="Cerrar notificación" @click=${this.hide}>×</button></div>` : ''}</div>`; }
}

export class DsTooltip extends DsElement {
  static properties = { text: {}, label: {} };
  static styles = [sharedStyles, css`
    :host { display: inline-block; position: relative; }
    button { border: 1px solid #cdd3e0; background: white; border-radius: 8px; padding: 8px 12px; }
    .tip { position: absolute; z-index: 2; bottom: calc(100% + 6px); left: 0; width: max-content; max-width: 220px; border-radius: 8px; padding: 7px 10px; background: #252044; color: white; font-size: 13px; visibility: hidden; }
    :host(:hover) .tip, :host(:focus-within) .tip { visibility: visible; }
  `];
  render() { return html`<button aria-describedby="tip" @keydown=${event => { if (event.key === 'Escape') this.blurTip(); }}>${this.label || 'Ayuda'}</button><span class="tip" id="tip" role="tooltip">${this.text}</span>`; }
  blurTip() { this.renderRoot.querySelector('button')?.blur(); }
}
