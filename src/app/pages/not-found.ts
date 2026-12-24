import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-6xl px-5 py-24">
      <p class="text-xs uppercase tracking-[0.18em] text-gold">404</p>
      <h1 class="mt-3 font-serif text-4xl">This page is not on the site.</h1>
      <a routerLink="/" class="mt-6 inline-block text-gold">Back to the home page</a>
    </section>
  `,
})
export class NotFoundPage {}
