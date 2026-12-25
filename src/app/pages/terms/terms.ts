import { Component } from '@angular/core';
import { site } from '../../content/site';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-terms',
  imports: [PageHero],
  templateUrl: './terms.html',
  styleUrl: './terms.scss',
})
export class TermsPage {
  readonly site = site;
}
