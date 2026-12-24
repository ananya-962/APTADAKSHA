import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cta-band',
  imports: [RouterLink],
  template: `
    <section class="border-t border-line bg-panel">
      <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-12 md:flex-row md:items-center">
        <div>
          <h2 class="font-serif text-3xl">Discuss a requirement</h2>
          <p class="mt-2 max-w-xl text-sm leading-6 text-mist">
            Send a short brief. If the matter is outside this practice, you will hear that directly.
          </p>
        </div>
        <a routerLink="/contact" class="bg-gold px-5 py-3 text-sm font-semibold text-ink">Open the contact form</a>
      </div>
    </section>
  `,
})
export class CtaBand {}
