import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { services } from '../../content/site';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { PageHero } from '../../shared/page-hero/page-hero';
import { NotFoundPage } from '../not-found/not-found';

@Component({
  selector: 'app-service-page',
  imports: [PageHero, CtaBand, NotFoundPage],
  templateUrl: './service-page.html',
  styleUrl: './service-page.scss',
})
export class ServicePage {
  private readonly route = inject(ActivatedRoute);
  readonly service = toSignal(
    this.route.paramMap.pipe(map((params) => services.find((item) => item.slug === params.get('slug')))),
  );
}
