import { html, css } from 'lit';
import { DsElement, sharedStyles } from './base.js';

const fieldStyles = css`
  :host { display: block; }
  label { display: grid; gap: 6px; font-size: 14px; font-weight: 650; }
  input:not([type="checkbox"]):not([type="radio"]), select, textarea { width: 100%; min-width: 0; padding: 10px 12px; color: var(--ds-semantic-color-text, #19243a); background: var(--ds-semantic-color-surface, white); border: 1px solid var(--ds-component-input-border, #cdd3e0); border-radius: var(--ds-semantic-radius-control, 12px); }
  input[type="checkbox"], input[type="radio"] { accent-color: var(--ds-semantic-color-action, #6354df); }
  .inline { display: flex; align-items: center; gap: 8px; }
`;

export class DsInput extends DsElement {
  static properties = { label: {}, placeholder: {}, value: {}, type: {}, disabled: { type: Boolean } };
  static styles = [sharedStyles, fieldStyles];
  constructor() { super(); this.value = ''; this.type = 'text'; this.disabled = false; }
  onInput(event) { this.value = event.target.value; this.emit('ds-input', { value: this.value }); }
  render() { return html`<label>${this.label || 'Texto'}<input type=${this.type} placeholder=${this.placeholder || ''} .value=${this.value} ?disabled=${this.disabled} @input=${this.onInput}></label>`; }
}

export class DsSearch extends DsInput {
  constructor() { super(); this.type = 'search'; this.label = 'Buscar'; }
}

export class DsSelect extends DsElement {
  static properties = { label: {}, options: { attribute: false }, value: {} };
  static styles = [sharedStyles, fieldStyles];
  constructor() { super(); this.options = []; this.value = ''; }
  onChange(event) { this.value = event.target.value; this.emit('ds-change', { value: this.value }); }
  render() { return html`<label>${this.label || 'Seleccionar'}<select @change=${this.onChange}>${this.options.map(option => html`<option value=${option.value} .selected=${option.value === this.value}>${option.label}</option>`)}</select></label>`; }
}

export class DsCheckbox extends DsElement {
  static properties = { checked: { type: Boolean, reflect: true }, disabled: { type: Boolean } };
  static styles = [sharedStyles, fieldStyles];
  constructor() { super(); this.checked = false; }
  onChange(event) { this.checked = event.target.checked; this.emit('ds-change', { checked: this.checked }); }
  render() { return html`<label class="inline"><input type="checkbox" .checked=${this.checked} ?disabled=${this.disabled} @change=${this.onChange}><slot></slot></label>`; }
}

export class DsToggle extends DsCheckbox {
  static styles = [sharedStyles, fieldStyles, css`
    input { appearance: none; width: 38px; height: 22px; margin: 0; border-radius: 20px; background: #8793a8; cursor: pointer; }
    input::after { content: ''; display: block; width: 16px; height: 16px; margin: 3px; border-radius: 50%; background: white; }
    input:checked { background: var(--ds-semantic-color-action, #6354df); }
    input:checked::after { transform: translateX(16px); }
  `];
  render() { return html`<label class="inline"><input type="checkbox" role="switch" .checked=${this.checked} ?disabled=${this.disabled} @change=${this.onChange}><slot></slot></label>`; }
}

export class DsUpload extends DsElement {
  static properties = { accept: {}, multiple: { type: Boolean }, files: { state: true } };
  static styles = [sharedStyles, fieldStyles];
  constructor() { super(); this.files = []; }
  onChange(event) { this.files = [...event.target.files]; this.emit('ds-files', { files: this.files }); }
  render() { return html`<label>Subir archivos<input type="file" accept=${this.accept || ''} ?multiple=${this.multiple} @change=${this.onChange}><small>${this.files.map(file => file.name).join(', ') || 'Ningún archivo seleccionado'}</small></label>`; }
}

export class DsMultiselect extends DsElement {
  static properties = { options: { attribute: false }, value: { attribute: false }, label: {} };
  static styles = [sharedStyles, fieldStyles, css`
    fieldset { border: 1px solid var(--ds-semantic-color-border, #cdd3e0); border-radius: 12px; display: grid; gap: 8px; padding: 12px; }
    legend { font-weight: 650; } label { font-weight: 500; }
  `];
  constructor() { super(); this.options = []; this.value = []; }
  onChange(event) {
    const selected = new Set(this.value);
    if (event.target.checked) selected.add(event.target.value); else selected.delete(event.target.value);
    this.value = [...selected];
    this.emit('ds-change', { value: this.value });
  }
  render() { return html`<fieldset><legend>${this.label || 'Opciones'}</legend>${this.options.map(option => html`<label class="inline"><input type="checkbox" value=${option.value} .checked=${this.value.includes(option.value)} @change=${this.onChange}>${option.label}</label>`)}</fieldset>`; }
}

export class DsRating extends DsElement {
  static properties = { value: { type: Number } };
  static styles = [sharedStyles, css`
    fieldset { border: 0; padding: 0; margin: 0; }
    .stars { display: flex; gap: 5px; }
    label { position: relative; cursor: pointer; color: #79859b; font-size: 26px; }
    label.active { color: #865400; }
    input { position: absolute; width: 1px; height: 1px; opacity: 0; }
    label:focus-within { outline: 2px solid #6354df; outline-offset: 2px; }
  `];
  constructor() { super(); this.value = 0; }
  onChange(event) { this.value = Number(event.target.value); this.emit('ds-change', { value: this.value }); }
  render() { return html`<fieldset><legend>Valoración</legend><div class="stars">${[1, 2, 3, 4, 5].map(n => html`<label class=${n <= this.value ? 'active' : ''}><input type="radio" name="rating" value=${n} aria-label=${`${n} de 5`} .checked=${n === this.value} @change=${this.onChange}>★</label>`)}</div></fieldset>`; }
}

export class DsChatInput extends DsElement {
  static properties = { value: {} };
  static styles = [sharedStyles, fieldStyles, css`
    form { display: flex; gap: 8px; align-items: end; } label { flex: 1; min-width: 0; }
    button { padding: 11px 14px; border: 0; border-radius: 12px; background: var(--ds-semantic-color-action, #6354df); color: white; }
  `];
  constructor() { super(); this.value = ''; }
  submit(event) {
    event.preventDefault();
    const message = this.value.trim();
    if (!message) return;
    this.emit('ds-send', { message });
    this.value = '';
  }
  render() { return html`<form @submit=${this.submit}><label>Mensaje<input placeholder="Escribe un mensaje" .value=${this.value} @input=${event => { this.value = event.target.value; }}></label><button ?disabled=${!this.value.trim()}>Enviar</button></form>`; }
}
