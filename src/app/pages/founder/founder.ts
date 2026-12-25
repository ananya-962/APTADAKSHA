import { Component } from '@angular/core';
import { site } from '../../content/site';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-founder',
  imports: [PageHero],
  templateUrl: './founder.html',
  styleUrl: './founder.scss',
})
export class FounderPage {
  readonly site = site;
}
