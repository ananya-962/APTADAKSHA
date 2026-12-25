import { Component } from '@angular/core';
import { industries } from '../../content/site';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-industries',
  imports: [PageHero],
  templateUrl: './industries.html',
  styleUrl: './industries.scss',
})
export class IndustriesPage {
  readonly industries = industries;
}
