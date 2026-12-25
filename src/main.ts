import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { site } from './app/content/site';
import { reportError } from './app/report-error';

bootstrapApplication(App, appConfig).catch((err: unknown) => {
  console.error(err);
  reportError('startup', err);
  showStartupError();
});

function showStartupError() {
  const root = document.querySelector('app-root') ?? document.body;
  const panel = document.createElement('main');
  panel.style.cssText =
    'max-width:42rem;margin:0 auto;padding:6rem 1.25rem;font-family:"Source Sans 3",Segoe UI,sans-serif;color:#0e2444;background:#f3efe4;min-height:100vh;box-sizing:border-box';

  const kicker = document.createElement('p');
  kicker.textContent = site.name;
  kicker.style.cssText = 'margin:0;font-size:0.75rem;letter-spacing:0.18em;text-transform:uppercase;color:#8c6e2f';

  const heading = document.createElement('h1');
  heading.textContent = 'The page could not be opened.';
  heading.style.cssText = 'margin:0.75rem 0 0;font-family:"Libre Baskerville",Georgia,serif;font-size:2.25rem;font-weight:400';

  const detail = document.createElement('p');
  detail.textContent = `Please refresh the page. If it still does not open, write to ${site.email}.`;
  detail.style.cssText = 'margin:1rem 0 0;max-width:36rem;font-size:0.95rem;line-height:1.6;color:#3e5168';

  const actions = document.createElement('p');
  actions.style.cssText = 'margin:1.5rem 0 0;display:flex;gap:1.25rem;align-items:center';

  const refresh = document.createElement('button');
  refresh.type = 'button';
  refresh.textContent = 'Refresh the page';
  refresh.style.cssText = 'border:0;background:#0e2444;color:#f7f5f0;padding:0.75rem 1.25rem;font:inherit;cursor:pointer';
  refresh.addEventListener('click', () => location.reload());

  const mail = document.createElement('a');
  mail.href = `mailto:${site.email}`;
  mail.textContent = site.email;
  mail.style.cssText = 'color:#8c6e2f';

  actions.append(refresh, mail);
  panel.append(kicker, heading, detail, actions);
  root.replaceChildren(panel);
}
