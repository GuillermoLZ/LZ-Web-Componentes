import { LitElement, css } from 'lit';

export const sharedStyles = css`
  :host { font-family: inherit; color: var(--ds-semantic-color-text, #19243a); box-sizing: border-box; }
  *, *::before, *::after { box-sizing: border-box; }
  button, input, select, textarea { font: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--ds-semantic-color-action, #6354df); outline-offset: 3px; }
  button:disabled, input:disabled { opacity: .55; cursor: not-allowed; }
`;

export class DsElement extends LitElement {
  emit(type, detail = {}) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }
}

export function define(name, element) {
  if (!customElements.get(name)) customElements.define(name, element);
}
