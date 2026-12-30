import { html, css } from 'lit';
import { DsElement, sharedStyles } from './base.js';

export class DsButton extends DsElement {
  static shadowRootOptions = { ...DsElement.shadowRootOptions, delegatesFocus: true };
  static properties = { variant: { reflect: true }, disabled: { type: Boolean, reflect: true } };
  static styles = [sharedStyles, css`
    :host { display: inline-block; }
    button { border: 1px solid transparent; border-radius: var(--ds-component-button-radius, 12px); padding: 10px 18px; font-weight: 650; background: var(--ds-component-button-background, #6354df); color: white; }
    button:hover:not(:disabled) { background: var(--ds-component-button-hover, #4836b3); }
    :host([variant="secondary"]) button { background: var(--ds-semantic-color-surface, white); color: var(--ds-semantic-color-action, #6354df); border-color: currentColor; }
  `];
  constructor() { super(); this.variant = 'primary'; this.disabled = false; }
  render() { return html`<button type="button" ?disabled=${this.disabled}><slot></slot></button>`; }
}

export class DsBadge extends DsElement {
  static properties = { tone: { reflect: true } };
  static styles = [sharedStyles, css`
    :host { display: inline-block; }
    span { display: inline-block; border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: 700; background: #eeebff; color: #4836b3; }
    :host([tone="success"]) span { background: #e0f5e9; color: var(--ds-semantic-color-success, #16734b); }
    :host([tone="danger"]) span { background: #ffe8eb; color: var(--ds-semantic-color-danger, #b42338); }
  `];
  constructor() { super(); this.tone = 'neutral'; }
  render() { return html`<span><slot></slot></span>`; }
}

export class DsCard extends DsElement {
  static styles = [sharedStyles, css`
    :host { display: block; }
    article { border: 1px solid var(--ds-semantic-color-border, #cdd3e0); border-radius: 16px; overflow: hidden; background: var(--ds-semantic-color-surface, white); }
    header { padding: 14px 18px; background: var(--ds-semantic-color-subtle, #f1f3f8); font-weight: 700; }
    section, footer { padding: 16px 18px; }
    footer[hidden] { display: none; }
  `];
  static properties = { hasFooter: { state: true } };
  render() { return html`<article><header><slot name="title"></slot></header><section><slot></slot></section><footer ?hidden=${!this.hasFooter}><slot name="footer" @slotchange=${this.onFooter}></slot></footer></article>`; }
  onFooter(event) { this.hasFooter = event.target.assignedElements().length > 0; }
}

export class DsAlert extends DsElement {
  static properties = { tone: { reflect: true } };
  static styles = [sharedStyles, css`
    :host { display: block; }
    div { padding: 12px 16px; border-radius: 10px; border-left: 4px solid var(--ds-semantic-color-action, #6354df); background: #eeebff; }
    :host([tone="success"]) div { border-color: #16734b; background: #e0f5e9; }
    :host([tone="danger"]) div { border-color: #b42338; background: #ffe8eb; }
  `];
  constructor() { super(); this.tone = 'info'; }
  render() { return html`<div role="status"><slot></slot></div>`; }
}

export class DsAvatar extends DsElement {
  static properties = { name: {}, src: {} };
  static styles = [sharedStyles, css`
    :host { display: inline-block; }
    span, img { width: 42px; height: 42px; display: grid; place-items: center; border-radius: 50%; background: #eeebff; color: #4836b3; font-weight: 700; object-fit: cover; }
  `];
  render() {
    const initials = (this.name || '?').trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
    return this.src ? html`<img src=${this.src} alt=${this.name || ''}>` : html`<span role="img" aria-label=${this.name || 'Avatar'}>${initials}</span>`;
  }
}

export class DsSpinner extends DsElement {
  static properties = { label: {} };
  static styles = [sharedStyles, css`
    :host { display: inline-block; }
    span { display: block; width: 24px; height: 24px; border: 3px solid #ddd7ff; border-top-color: var(--ds-semantic-color-action, #6354df); border-radius: 50%; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { span { animation: none; } }
  `];
  render() { return html`<span role="status" aria-label=${this.label || 'Cargando'}></span>`; }
}

export class DsProgress extends DsElement {
  static properties = { value: { type: Number }, label: {} };
  static styles = [sharedStyles, css`
    :host { display: block; }
    progress { width: 100%; height: 12px; accent-color: var(--ds-semantic-color-action, #6354df); }
  `];
  constructor() { super(); this.value = 0; }
  render() { return html`<progress max="100" .value=${Math.max(0, Math.min(100, this.value))} aria-label=${this.label || 'Progreso'}></progress>`; }
}
