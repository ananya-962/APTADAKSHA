import { Component } from '@angular/core';
import { site } from '../../content/site';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-media',
  imports: [PageHero],
  templateUrl: './media.html',
  styleUrl: './media.scss',
})
export class MediaPage {
  readonly site = site;
}
