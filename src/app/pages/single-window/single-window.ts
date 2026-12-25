import { Component } from '@angular/core';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-single-window',
  imports: [PageHero, CtaBand],
  templateUrl: './single-window.html',
  styleUrl: './single-window.scss',
})
export class SingleWindowPage {
  readonly points = [
    { title: 'What the portal shows', text: 'An indicative path and a list of departments. It is a map, not a decision.' },
    { title: 'What starts the clock', text: 'A complete application. A missing drawing or NOC means the published number of days has not begun.' },
    { title: 'Where files wait', text: 'Between two departments, or inside the company, on a document nobody has been asked for in writing.' },
    { title: 'How we use it', text: 'We build a dependency list from the portal and from the live queries, then follow those items.' },
  ];
}
