import { define } from './base.js';
import { DsButton, DsBadge, DsCard, DsAlert, DsAvatar, DsSpinner, DsProgress } from './primitives.js';
import { DsInput, DsSearch, DsSelect, DsCheckbox, DsToggle, DsUpload, DsMultiselect, DsRating, DsChatInput } from './forms.js';
import { DsPagination, DsStepper, DsBreadcrumbs, DsTabs, DsAccordion } from './navigation.js';
import { DsModal, DsToast, DsTooltip } from './feedback.js';
import { DsTable } from './table.js';

export const components = {
  'ds-button': DsButton, 'ds-badge': DsBadge, 'ds-card': DsCard, 'ds-alert': DsAlert,
  'ds-avatar': DsAvatar, 'ds-spinner': DsSpinner, 'ds-progress': DsProgress,
  'ds-input': DsInput, 'ds-search': DsSearch, 'ds-select': DsSelect, 'ds-checkbox': DsCheckbox,
  'ds-toggle': DsToggle, 'ds-upload': DsUpload, 'ds-multiselect': DsMultiselect,
  'ds-rating': DsRating, 'ds-chat-input': DsChatInput, 'ds-pagination': DsPagination,
  'ds-stepper': DsStepper, 'ds-breadcrumbs': DsBreadcrumbs, 'ds-tabs': DsTabs,
  'ds-accordion': DsAccordion, 'ds-modal': DsModal, 'ds-toast': DsToast,
  'ds-tooltip': DsTooltip, 'ds-table': DsTable,
};

for (const [name, component] of Object.entries(components)) define(name, component);
export { DsElement } from './base.js';
export * from './primitives.js';
export * from './forms.js';
export * from './navigation.js';
export * from './feedback.js';
export * from './table.js';
