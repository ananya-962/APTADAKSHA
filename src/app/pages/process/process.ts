import { Component } from '@angular/core';
import { steps } from '../../content/site';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-process',
  imports: [PageHero, CtaBand],
  templateUrl: './process.html',
  styleUrl: './process.scss',
})
export class ProcessPage {
  readonly steps = steps;
}
