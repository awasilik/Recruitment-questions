import { icons } from '../icons';

const CARE_ITEMS = [
  { title: 'My profile', subtitle: 'Account & preferences' },
  { title: 'Remote care', subtitle: 'Scheduled online follow-ups' },
  { title: 'Hearing care clinic', subtitle: 'Contact your audiologist' },
];

const APP_ITEMS = [
  { title: 'App settings', subtitle: 'Language, display & accessibility' },
  { title: 'Notifications', subtitle: 'Battery alerts & reminders' },
  { title: 'Instructions for use', subtitle: 'Quick guide & safety info' },
  { title: 'Legal & privacy', subtitle: 'Terms, data & consents' },
];

function renderStaticGroup(items: { title: string; subtitle: string }[]): string {
  return `
    <div class="card list-card">
      ${items
        .map(
          (item) => `
          <div class="list-row is-static" aria-disabled="true">
            <div>
              <div class="row-title">${item.title}</div>
              <div class="row-subtitle">${item.subtitle}</div>
            </div>
            <span class="chevron">${icons.chevron}</span>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

export function renderMoreScreen(): HTMLElement {
  const container = document.createElement('section');
  container.className = 'screen';

  container.innerHTML = `
    <header class="screen-header">
      <h1>More</h1>
    </header>

    <div class="section-block">
      <div class="section-label">Care & account</div>
      ${renderStaticGroup(CARE_ITEMS)}
    </div>

    <div class="section-block">
      <div class="section-label">Application</div>
      ${renderStaticGroup(APP_ITEMS)}
    </div>

    <footer class="app-version">Aurio Companion · v0.1.0 (Prototype)</footer>
  `;

  return container;
}
