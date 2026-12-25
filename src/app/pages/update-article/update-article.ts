import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { posts } from '../../content/posts';
import { NotFoundPage } from '../not-found/not-found';

@Component({
  selector: 'app-update-article',
  imports: [RouterLink, NotFoundPage],
  templateUrl: './update-article.html',
  styleUrl: './update-article.scss',
})
export class UpdateArticlePage {
  private readonly route = inject(ActivatedRoute);
  readonly post = toSignal(
    this.route.paramMap.pipe(map((params) => posts.find((item) => item.slug === params.get('slug')))),
  );
}
