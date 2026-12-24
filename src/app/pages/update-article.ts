import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { posts } from '../content/posts';
import { NotFoundPage } from './not-found';

@Component({
  selector: 'app-update-article',
  imports: [RouterLink, NotFoundPage],
  template: `
    @if (post(); as current) {
      <article class="mx-auto max-w-3xl px-5 py-16">
        <a routerLink="/updates" class="text-sm text-gold">All insights</a>
        <p class="mt-6 text-xs uppercase tracking-[0.16em] text-gold">{{ current.category }} · {{ current.date }}</p>
        <h1 class="mt-3 font-serif text-4xl leading-tight">{{ current.title }}</h1>
        <div class="mt-8 space-y-4 text-sm leading-7 text-mist">
          @for (paragraph of current.paragraphs; track paragraph) {
            <p>{{ paragraph }}</p>
          }
        </div>
      </article>
    } @else {
      <app-not-found />
    }
  `,
})
export class UpdateArticlePage {
  private readonly route = inject(ActivatedRoute);
  readonly post = toSignal(
    this.route.paramMap.pipe(map((params) => posts.find((item) => item.slug === params.get('slug')))),
  );
}
