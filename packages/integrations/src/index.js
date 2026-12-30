import { LitElement, html, css } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

// Inject the licensed Froala constructor from the host application.
export class DsRichText extends LitElement {
  static properties = { editorConstructor: { attribute: false }, config: { attribute: false }, value: {} };
  static styles = css`:host { display: block; } .editor { min-height: 120px; border: 1px solid var(--ds-semantic-color-border, #cdd3e0); border-radius: 8px; padding: 12px; }`;
  constructor() { super(); this.value = ''; this.config = {}; }
  updated(changed) {
    if (changed.has('editorConstructor') || changed.has('config')) {
      this.destroyEditor();
      if (this.editorConstructor && this.isConnected) {
        const host = this.renderRoot.querySelector('.editor');
        const component = this;
        const events = this.config.events || {};
        this.editor = new this.editorConstructor(host, {
          ...this.config,
          events: {
            ...events,
            initialized() { this.html.set(component.value || ''); events.initialized?.call(this); },
            contentChanged() {
              component.value = this.html.get();
              component.dispatchEvent(new CustomEvent('ds-content', { detail: { value: component.value }, bubbles: true, composed: true }));
              events.contentChanged?.call(this);
            },
          },
        });
      }
    }
    if (changed.has('value') && this.editor && this.editor.html.get() !== this.value) this.editor.html.set(this.value || '');
  }
  destroyEditor() { this.editor?.destroy(); this.editor = undefined; }
  disconnectedCallback() { super.disconnectedCallback(); this.destroyEditor(); }
  connectedCallback() { super.connectedCallback(); if (this.hasUpdated) this.requestUpdate('editorConstructor'); }
  render() { return html`<div class="editor" aria-label="Editor de texto"></div>`; }
}

// A host may attach its player library through a factory returning { destroy() }.
export class DsVideoPlayer extends LitElement {
  static properties = { src: {}, poster: {}, captions: {}, playerFactory: { attribute: false } };
  static styles = css`:host { display: block; } video { display: block; width: 100%; border-radius: 12px; background: #171b33; }`;
  updated(changed) {
    if (changed.has('playerFactory')) {
      this.destroyPlayer();
      if (this.playerFactory && this.isConnected) this.player = this.playerFactory(this.renderRoot.querySelector('video'));
    }
  }
  destroyPlayer() { this.player?.destroy?.(); this.player = undefined; }
  disconnectedCallback() { super.disconnectedCallback(); this.destroyPlayer(); }
  connectedCallback() { super.connectedCallback(); if (this.hasUpdated) this.requestUpdate('playerFactory'); }
  forward(event) {
    const video = event.target;
    this.dispatchEvent(new CustomEvent('ds-video-event', { detail: { type: event.type, currentTime: video.currentTime }, bubbles: true, composed: true }));
  }
  render() {
    return html`<video controls playsinline preload="metadata" src=${ifDefined(this.src || undefined)} poster=${ifDefined(this.poster || undefined)} @play=${this.forward} @pause=${this.forward} @ended=${this.forward}>${this.captions ? html`<track kind="captions" src=${this.captions} srclang="es" label="Español" default>` : ''}</video>`;
  }
}

if (!customElements.get('ds-rich-text')) customElements.define('ds-rich-text', DsRichText);
if (!customElements.get('ds-video-player')) customElements.define('ds-video-player', DsVideoPlayer);
