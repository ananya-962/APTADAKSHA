import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { services } from '../content/site';
import { CtaBand } from '../shared/cta-band';
import { PageHero } from '../shared/page-hero';
import { NotFoundPage } from './not-found';

@Component({
  selector: 'app-service-page',
  imports: [PageHero, CtaBand, NotFoundPage],
  template: `
    @if (service(); as current) {
      <app-page-hero [kicker]="current.kicker" [title]="current.title" [lede]="current.summary" />
      <section class="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-3">
        @for (offering of current.offerings; track offering.title) {
          <article class="border border-line bg-panel p-5">
            <h2 class="font-serif text-2xl">{{ offering.title }}</h2>
            <p class="mt-3 text-sm leading-6 text-mist">{{ offering.text }}</p>
            <ul class="mt-4 space-y-2 text-sm text-cream/90">
              @for (item of offering.items; track item) {
                <li class="border-t border-line pt-2">{{ item }}</li>
              }
            </ul>
          </article>
        }
      </section>
      <app-cta-band />
    } @else {
      <app-not-found />
    }
  `,
})
export class ServicePage {
  private readonly route = inject(ActivatedRoute);
  readonly service = toSignal(
    this.route.paramMap.pipe(map((params) => services.find((item) => item.slug === params.get('slug')))),
  );
}
