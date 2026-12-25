import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-hero',
  imports: [RouterLink],
  templateUrl: './page-hero.html',
  styleUrl: './page-hero.scss',
})
export class PageHero {
  readonly kicker = input.required<string>();
  readonly title = input.required<string>();
  readonly lede = input<string>();
  readonly action = input<{ href: string; label: string }>();
}
