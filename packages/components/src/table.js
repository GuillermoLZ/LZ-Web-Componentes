import { html, css } from 'lit';
import { DsElement, sharedStyles } from './base.js';

export class DsTable extends DsElement {
  static properties = { columns: { attribute: false }, rows: { attribute: false }, sortKey: { state: true }, ascending: { state: true }, caption: {} };
  static styles = [sharedStyles, css`
    :host { display: block; overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; text-align: left; }
    caption { text-align: left; font-weight: 700; padding-bottom: 8px; }
    th, td { padding: 10px; border-bottom: 1px solid var(--ds-semantic-color-border, #cdd3e0); }
    th { background: var(--ds-semantic-color-subtle, #f1f3f8); }
    button { background: transparent; border: 0; color: inherit; font-weight: 700; }
  `];
  constructor() { super(); this.columns = []; this.rows = []; this.sortKey = ''; this.ascending = true; }
  sort(key) {
    this.ascending = this.sortKey === key ? !this.ascending : true;
    this.sortKey = key;
    this.emit('ds-sort', { key, ascending: this.ascending });
  }
  render() {
    const rows = [...this.rows];
    if (this.sortKey) rows.sort((a, b) => String(a[this.sortKey] ?? '').localeCompare(String(b[this.sortKey] ?? ''), undefined, { numeric: true }) * (this.ascending ? 1 : -1));
    return html`<table><caption>${this.caption || 'Datos'}</caption><thead><tr>${this.columns.map(col => html`<th scope="col" aria-sort=${this.sortKey === col.key ? (this.ascending ? 'ascending' : 'descending') : 'none'}><button @click=${() => this.sort(col.key)}>${col.label} ${this.sortKey === col.key ? (this.ascending ? '↑' : '↓') : '↕'}</button></th>`)}</tr></thead><tbody>${rows.map(row => html`<tr>${this.columns.map(col => html`<td>${row[col.key]}</td>`)}</tr>`)}</tbody></table>`;
  }
}
