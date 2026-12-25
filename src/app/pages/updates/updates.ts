import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { posts } from '../../content/posts';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-updates',
  imports: [PageHero, RouterLink],
  templateUrl: './updates.html',
  styleUrl: './updates.scss',
})
export class UpdatesPage {
  readonly posts = posts;
}
