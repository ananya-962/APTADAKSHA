import { Component } from '@angular/core';
import { site } from '../../content/site';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-about',
  imports: [PageHero, CtaBand],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutPage {
  readonly site = site;
}
