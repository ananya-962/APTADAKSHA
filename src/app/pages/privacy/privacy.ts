import { Component } from '@angular/core';
import { site } from '../../content/site';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-privacy',
  imports: [PageHero],
  templateUrl: './privacy.html',
  styleUrl: './privacy.scss',
})
export class PrivacyPage {
  readonly site = site;
}
