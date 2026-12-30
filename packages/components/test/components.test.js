import { afterEach, describe, expect, it } from 'vitest';
import '../src/index.js';

const mounted = [];
async function mount(tag, properties = {}) {
  const element = document.createElement(tag);
  Object.assign(element, properties);
  document.body.append(element);
  mounted.push(element);
  await element.updateComplete;
  return element;
}
const nextEvent = (element, type) => new Promise(resolve => element.addEventListener(type, resolve, { once: true }));
afterEach(() => { for (const element of mounted.splice(0)) element.remove(); });

describe('Design system components', () => {
  it('reflects disabled state to the native button', async () => {
    const button = await mount('ds-button', { disabled: true });
    expect(button.shadowRoot.querySelector('button').disabled).toBe(true);
    button.disabled = false;
    await button.updateComplete;
    expect(button.shadowRoot.querySelector('button').disabled).toBe(false);
  });

  it('exposes input changes across the shadow boundary', async () => {
    const input = await mount('ds-input', { label: 'Nombre' });
    const native = input.shadowRoot.querySelector('input');
    const event = nextEvent(input, 'ds-input');
    native.value = 'Ana';
    native.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    expect((await event).detail.value).toBe('Ana');
    expect(input.value).toBe('Ana');
  });

  it('updates pagination and emits the new page', async () => {
    const pagination = await mount('ds-pagination', { total: 3 });
    const event = nextEvent(pagination, 'ds-page');
    pagination.shadowRoot.querySelectorAll('button')[1].click();
    expect((await event).detail.page).toBe(2);
    expect(pagination.page).toBe(2);
  });

  it('opens and closes the native dialog', async () => {
    const modal = await mount('ds-modal', { heading: 'Confirmación' });
    await modal.open();
    expect(modal.shadowRoot.querySelector('dialog').open).toBe(true);
    const closed = nextEvent(modal, 'ds-close');
    modal.close();
    await closed;
    expect(modal.shadowRoot.querySelector('dialog').open).toBe(false);
  });

  it('supports arrow navigation in tabs', async () => {
    const tabs = await mount('ds-tabs', { items: [{ label: 'Uso', content: 'A' }, { label: 'API', content: 'B' }] });
    const first = tabs.shadowRoot.querySelector('[role="tab"]');
    first.focus();
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await tabs.updateComplete;
    expect(tabs.active).toBe(1);
    expect(tabs.shadowRoot.activeElement.id).toBe('tab-1');
  });

  it('sorts table rows without mutating the supplied data', async () => {
    const rows = [{ name: 'Zeta' }, { name: 'Alfa' }];
    const table = await mount('ds-table', { columns: [{ key: 'name', label: 'Nombre' }], rows });
    table.shadowRoot.querySelector('button').click();
    await table.updateComplete;
    expect(table.shadowRoot.querySelector('tbody td').textContent.trim()).toBe('Alfa');
    expect(rows[0].name).toBe('Zeta');
  });
});
