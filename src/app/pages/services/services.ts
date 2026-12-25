import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { services } from '../../content/site';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-services',
  imports: [PageHero, RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class ServicesPage {
  readonly services = services;
}
