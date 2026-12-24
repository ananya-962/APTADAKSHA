import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-hero',
  imports: [RouterLink],
  template: `
    <section class="border-b border-line">
      <div class="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p class="text-xs uppercase tracking-[0.2em] text-gold">{{ kicker() }}</p>
        <h1 class="mt-4 max-w-3xl font-serif text-4xl leading-tight text-cream md:text-5xl">{{ title() }}</h1>
        @if (lede()) {
          <p class="mt-5 max-w-2xl text-base leading-7 text-mist">{{ lede() }}</p>
        }
        @if (action(); as link) {
          <a [routerLink]="link.href" class="mt-8 inline-block bg-gold px-5 py-3 text-sm font-semibold text-ink">
            {{ link.label }}
          </a>
        }
      </div>
    </section>
  `,
})
export class PageHero {
  readonly kicker = input.required<string>();
  readonly title = input.required<string>();
  readonly lede = input<string>();
  readonly action = input<{ href: string; label: string }>();
}
