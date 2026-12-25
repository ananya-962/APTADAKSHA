import { Component } from '@angular/core';
import { faqs } from '../../content/site';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-faq',
  imports: [PageHero],
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class FaqPage {
  readonly faqs = faqs;
}
